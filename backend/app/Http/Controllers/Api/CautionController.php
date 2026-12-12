<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\RemettreServietteRequest;
use App\Http\Requests\RetournerServietteRequest;
use App\Http\Resources\CautionResource;
use App\Models\Caution;
use App\Services\CautionService;
use App\Traits\ApiResponser;
use Illuminate\Http\Request;

class CautionController extends Controller
{
    use ApiResponser;

    public function __construct(private CautionService $cautionService)
    {
    }

    public function remettre(RemettreServietteRequest $request)
    {
        $caution = $this->cautionService->remettreServiette(
            $request->validated(),
            $request->user()
        );

        return $this->success(new CautionResource($caution), 'Caution enregistrée et serviette remise.', 201);
    }

    public function retourner(RetournerServietteRequest $request, Caution $caution)
    {
        $caution = $this->cautionService->retournerServiette(
            $caution,
            $request->validated(),
            $request->user()
        );

        return $this->success(new CautionResource($caution), 'Retour de serviette traité avec succès.');
    }

    public function index(Request $request)
    {
        $query = Caution::with('client', 'serviette')->latest();

        if ($request->filled('statut')) {
            $query->where('statut', $request->statut);
        }

        // Recherche : nom du client, numéro de chambre ou numéro de serviette
        if ($request->filled('q')) {
            $search = $request->q;
            $query->where(function ($q) use ($search) {
                $q->whereHas('client', function ($c) use ($search) {
                    $c->where('nom', 'like', "%{$search}%")
                      ->orWhere('chambre', 'like', "%{$search}%");
                })->orWhereHas('serviette', function ($s) use ($search) {
                    $s->where('numero', 'like', "%{$search}%");
                });
            });
        }

        return $this->success(CautionResource::collection($query->paginate(20)));
    }
}
