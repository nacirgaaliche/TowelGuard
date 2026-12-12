<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class RemettreServietteRequest extends FormRequest
{
    public function authorize(): bool
    {
        return in_array($this->user()->role, ['receptionniste', 'agent_piscine', 'directeur']);
    }

    public function rules(): array
    {
        return [
            'client_id' => 'nullable|exists:clients,id',
            'nom' => 'required_without:client_id|string|max:255',
            'chambre' => 'required_without:client_id|string|max:20',
            'serviette_numero' => 'required|string|max:50',
            'montant' => 'required|numeric|min:0|max:1000',
        ];
    }

    public function messages(): array
    {
        return [
            'nom.required_without' => 'Le nom du client est obligatoire.',
            'chambre.required_without' => 'Le numéro de chambre est obligatoire.',
            'serviette_numero.required' => 'Le code de la serviette est obligatoire.',
            'montant.required' => 'Le montant de la caution est obligatoire.',
            'montant.min' => 'Le montant ne peut pas être négatif.',
            'montant.max' => 'Le montant semble anormalement élevé.',
        ];
    }
}
