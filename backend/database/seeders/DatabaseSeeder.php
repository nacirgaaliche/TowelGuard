<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::create(['nom' => 'Amine Réception', 'email' => 'reception@cautionpro.tn', 'password' => Hash::make('password'), 'role' => 'receptionniste']);
        User::create(['nom' => 'Sami Piscine',    'email' => 'piscine@cautionpro.tn',  'password' => Hash::make('password'), 'role' => 'agent_piscine']);
        User::create(['nom' => 'Directeur Hôtel',  'email' => 'directeur@cautionpro.tn', 'password' => Hash::make('password'), 'role' => 'directeur']);
        User::create(['nom' => 'Contrôleur',       'email' => 'controle@cautionpro.tn',  'password' => Hash::make('password'), 'role' => 'controleur']);
    }
}
