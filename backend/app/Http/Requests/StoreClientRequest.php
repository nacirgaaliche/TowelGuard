<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreClientRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'nom' => 'required|string|max:255',
            'chambre' => 'required|string|max:20',
            'telephone' => 'nullable|string|max:30|regex:/^[0-9+\s]+$/',
        ];
    }

    public function messages(): array
    {
        return [
            'nom.required' => 'Le nom du client est obligatoire.',
            'chambre.required' => 'Le numéro de chambre est obligatoire.',
            'telephone.regex' => 'Le numéro de téléphone est invalide.',
        ];
    }
}
