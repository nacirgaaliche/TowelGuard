<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ClientResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'nom' => $this->nom,
            'chambre' => $this->chambre,
            'telephone' => $this->telephone,
            'cautions' => CautionResource::collection($this->whenLoaded('cautions')),
            'created_at' => $this->created_at?->format('Y-m-d H:i'),
        ];
    }
}
