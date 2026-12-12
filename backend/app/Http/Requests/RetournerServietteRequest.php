<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class RetournerServietteRequest extends FormRequest
{
    public function authorize(): bool
    {
        return in_array($this->user()->role, ['receptionniste', 'agent_piscine', 'directeur']);
    }

    public function rules(): array
    {
        return [
            'etat_serviette' => 'required|in:bon,abime,perdue',
            'commentaire' => 'nullable|string|max:500',
        ];
    }

    public function messages(): array
    {
        return [
            'etat_serviette.required' => "L'état de la serviette est obligatoire.",
            'etat_serviette.in' => 'État invalide (valeurs acceptées : bon, abime, perdue).',
        ];
    }
}
