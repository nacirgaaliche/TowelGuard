<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('serviettes', function (Blueprint $table) {
            $table->id();
            $table->string('numero')->unique();
            $table->enum('etat', ['disponible', 'distribuee', 'rendue', 'perdue'])->default('disponible');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('serviettes');
    }
};
