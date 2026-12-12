<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CautionController;
use App\Http\Controllers\Api\ClientController;
use App\Http\Controllers\Api\RapportController;
use Illuminate\Support\Facades\Route;

// --- Authentification (5 tentatives par minute) ---
Route::post('/login', [AuthController::class, 'login'])->middleware('throttle:login');

Route::middleware(['auth:sanctum', 'throttle:api'])->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);

    // --- Clients ---
    Route::get('/clients', [ClientController::class, 'index']);
    Route::post('/clients', [ClientController::class, 'store']);
    Route::get('/clients/{client}', [ClientController::class, 'show']);

    // --- Cautions / Serviettes (Réceptionniste + Agent Piscine + Directeur) ---
    Route::middleware('role:receptionniste,agent_piscine,directeur')->group(function () {
        Route::post('/cautions/remettre', [CautionController::class, 'remettre']);
        Route::post('/cautions/{caution}/retourner', [CautionController::class, 'retourner']);
    });
    Route::get('/cautions', [CautionController::class, 'index']);

    // --- Rapports financiers (Directeur) ---
    Route::middleware('role:directeur')->group(function () {
        Route::get('/rapports/total-cautions', [RapportController::class, 'totalCautions']);
    });

    // --- Contrôle (Contrôleur + Directeur) ---
    Route::middleware('role:controleur,directeur')->group(function () {
        Route::get('/rapports/serviettes-distribuees', [RapportController::class, 'serviettesDistribuees']);
        Route::get('/rapports/serviettes-non-retournees', [RapportController::class, 'serviettesNonRetournees']);
        Route::get('/rapports/historique', [RapportController::class, 'historique']);
        Route::get('/rapports/evolution', [RapportController::class, 'evolution']);
        Route::get('/rapports/repartition', [RapportController::class, 'repartition']);
    });
});
