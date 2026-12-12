<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\CautionResource;
use App\Http\Resources\OperationResource;
use App\Http\Resources\ServietteResource;
use App\Services\RapportService;
use App\Traits\ApiResponser;

class RapportController extends Controller
{
    use ApiResponser;

    public function __construct(private RapportService $rapportService)
    {
    }

    public function totalCautions()
    {
        return $this->success($this->rapportService->totalCautions());
    }

    public function serviettesDistribuees()
    {
        $serviettes = $this->rapportService->serviettesDistribuees();
        return $this->success(ServietteResource::collection($serviettes));
    }

    public function serviettesNonRetournees()
    {
        $cautions = $this->rapportService->serviettesNonRetournees();
        return $this->success(CautionResource::collection($cautions));
    }

    public function historique()
    {
        $operations = $this->rapportService->historique();
        return $this->success(OperationResource::collection($operations));
    }

    public function evolution()
    {
        return $this->success($this->rapportService->evolutionCautions());
    }

    public function repartition()
    {
        return $this->success($this->rapportService->repartitionStatuts());
    }
}
