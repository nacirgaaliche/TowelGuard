<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class UserResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'nom' => $this->nom,
            'email' => $this->email,
            'role' => $this->role,
            'role_label' => $this->roleLabel(),
        ];
    }

    private function roleLabel(): string
    {
        return match ($this->role) {
            'receptionniste' => 'Réceptionniste',
            'agent_piscine' => 'Agent Piscine / Box Animation',
            'directeur' => 'Directeur',
            'controleur' => 'Contrôleur',
            default => $this->role,
        };
    }
}
