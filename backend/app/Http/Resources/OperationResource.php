<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class OperationResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'type' => $this->type,
            'type_label' => $this->typeLabel(),
            'date' => $this->date?->format('Y-m-d H:i'),
            'commentaire' => $this->commentaire,
            'employe' => new UserResource($this->whenLoaded('user')),
            'caution' => new CautionResource($this->whenLoaded('caution')),
        ];
    }

    private function typeLabel(): string
    {
        return match ($this->type) {
            'remise' => 'Remise de serviette',
            'retour' => 'Retour de serviette',
            'remboursement' => 'Remboursement caution',
            'confiscation' => 'Confiscation caution',
            default => $this->type,
        };
    }
}
