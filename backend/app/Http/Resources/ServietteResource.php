<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ServietteResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'numero' => $this->numero,
            'etat' => $this->etat,
            'etat_label' => $this->etatLabel(),
            'cautions' => CautionResource::collection($this->whenLoaded('cautions')),
        ];
    }

    private function etatLabel(): string
    {
        return match ($this->etat) {
            'disponible' => 'Disponible',
            'distribuee' => 'Distribuée',
            'rendue' => 'Rendue',
            'perdue' => 'Perdue',
            default => $this->etat,
        };
    }
}
