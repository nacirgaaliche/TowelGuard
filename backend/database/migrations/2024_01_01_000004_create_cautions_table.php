<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('cautions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('client_id')->constrained()->cascadeOnDelete();
            $table->foreignId('serviette_id')->constrained()->cascadeOnDelete();
            $table->decimal('montant', 8, 2);
            $table->enum('statut', ['encaissee', 'remboursee', 'confisquee'])->default('encaissee');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('cautions');
    }
};
