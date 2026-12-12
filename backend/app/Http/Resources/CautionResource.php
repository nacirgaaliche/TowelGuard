<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class CautionResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'montant' => (float) $this->montant,
            'statut' => $this->statut,
            'statut_label' => $this->statutLabel(),
            'client' => new ClientResource($this->whenLoaded('client')),
            'serviette' => new ServietteResource($this->whenLoaded('serviette')),
            'created_at' => $this->created_at?->format('Y-m-d H:i'),
        ];
    }

    private function statutLabel(): string
    {
        return match ($this->statut) {
            'encaissee' => 'Encaissée',
            'remboursee' => 'Remboursée',
            'confisquee' => 'Confisquée',
            default => $this->statut,
        };
    }
}
