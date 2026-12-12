<?php

namespace App\Services;

use App\Models\Caution;
use App\Models\Client;
use App\Models\Operation;
use App\Models\Serviette;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class CautionService
{
    /**
     * Cas d'utilisation : "Enregistrer Caution et Remettre Serviette"
     * Inclut : "Demander Serviette"
     */
    public function remettreServiette(array $data, User $employe): Caution
    {
        return DB::transaction(function () use ($data, $employe) {
            $client = isset($data['client_id'])
                ? Client::findOrFail($data['client_id'])
                : Client::create([
                    'nom' => $data['nom'],
                    'chambre' => $data['chambre'],
                ]);

            $serviette = Serviette::firstOrCreate(
                ['numero' => $data['serviette_numero']],
                ['etat' => 'disponible']
            );

            if ($serviette->etat === 'distribuee') {
                throw ValidationException::withMessages([
                    'serviette_numero' => ['Cette serviette est déjà distribuée à un autre client.'],
                ]);
            }

            $serviette->marquerDistribuee();

            $caution = Caution::create([
                'client_id' => $client->id,
                'serviette_id' => $serviette->id,
                'montant' => $data['montant'],
                'statut' => 'encaissee',
            ]);

            $this->enregistrerOperation($employe, $caution, 'remise');

            return $caution->load('client', 'serviette');
        });
    }

    /**
     * Cas d'utilisation : "Retourner Serviette" -> "Vérifier État Serviette" -> "Rembourser Caution"
     */
    public function retournerServiette(Caution $caution, array $data, User $employe): Caution
    {
        if ($caution->statut !== 'encaissee') {
            throw ValidationException::withMessages([
                'caution' => ['Cette caution a déjà été traitée.'],
            ]);
        }

        return DB::transaction(function () use ($caution, $data, $employe) {
            $bonEtat = $data['etat_serviette'] === 'bon';

            if ($bonEtat) {
                $caution->serviette->marquerRetour();
                $caution->rembourser();
                $type = 'remboursement';
            } else {
                $nouvelEtat = $data['etat_serviette'] === 'perdue' ? 'perdue' : 'rendue';
                $caution->serviette->update(['etat' => $nouvelEtat]);
                $caution->confisquer();
                $type = 'confiscation';
            }

            $this->enregistrerOperation($employe, $caution, $type, $data['commentaire'] ?? null);

            return $caution->fresh()->load('client', 'serviette');
        });
    }

    private function enregistrerOperation(User $employe, Caution $caution, string $type, ?string $commentaire = null): Operation
    {
        return Operation::create([
            'user_id' => $employe->id,
            'caution_id' => $caution->id,
            'type' => $type,
            'date' => now(),
            'commentaire' => $commentaire,
        ]);
    }
}
