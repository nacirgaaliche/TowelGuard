<?php

namespace App\Services;

use App\Models\Caution;
use App\Models\Operation;
use App\Models\Serviette;

class RapportService
{
    /** Cas d'utilisation : "Voir Total des Cautions" */
    public function totalCautions(): array
    {
        return [
            'total_encaisse' => (float) Caution::sum('montant'),
            'total_rembourse' => (float) Caution::where('statut', 'remboursee')->sum('montant'),
            'total_confisque' => (float) Caution::where('statut', 'confisquee')->sum('montant'),
            'cautions_actives' => Caution::where('statut', 'encaissee')->count(),
            'nb_serviettes_distribuees' => Serviette::where('etat', 'distribuee')->count(),
            'nb_serviettes_perdues' => Serviette::where('etat', 'perdue')->count(),
        ];
    }

    /** Cas d'utilisation : "Consulter Serviettes Distribuées" */
    public function serviettesDistribuees()
    {
        return Serviette::where('etat', 'distribuee')
            ->with('cautions.client')
            ->latest()
            ->get();
    }

    /** Cas d'utilisation : "Consulter Serviettes Non Retournées" */
    public function serviettesNonRetournees(int $seuilHeures = 24)
    {
        return Caution::where('statut', 'encaissee')
            ->whereHas('serviette', fn ($q) => $q->where('etat', 'distribuee'))
            ->with('client', 'serviette')
            ->where('created_at', '<', now()->subHours($seuilHeures))
            ->latest()
            ->get();
    }

    public function historique(int $perPage = 25)
    {
        return Operation::with('user', 'caution.client', 'caution.serviette')
            ->latest('date')
            ->paginate($perPage);
    }

    /** Évolution des cautions sur les 14 derniers jours (graphique en courbe) */
    public function evolutionCautions(int $jours = 14): array
    {
        $debut = now()->subDays($jours - 1)->startOfDay();

        $cautions = Caution::where('created_at', '>=', $debut)
            ->get()
            ->groupBy(fn ($c) => $c->created_at->format('Y-m-d'));

        $result = [];
        for ($i = 0; $i < $jours; $i++) {
            $date = $debut->copy()->addDays($i);
            $jourCautions = $cautions->get($date->format('Y-m-d'), collect());

            $result[] = [
                'date' => $date->format('d/m'),
                'encaissees' => $jourCautions->count(),
                'montant' => (float) $jourCautions->sum('montant'),
            ];
        }

        return $result;
    }

    /** Répartition des cautions par statut (graphique en anneau) */
    public function repartitionStatuts(): array
    {
        return [
            ['name' => 'Encaissées', 'value' => Caution::where('statut', 'encaissee')->count()],
            ['name' => 'Remboursées', 'value' => Caution::where('statut', 'remboursee')->count()],
            ['name' => 'Confisquées', 'value' => Caution::where('statut', 'confisquee')->count()],
        ];
    }
}
