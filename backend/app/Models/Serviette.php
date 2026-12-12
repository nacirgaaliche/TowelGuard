<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Serviette extends Model
{
    protected $fillable = ['numero', 'etat'];

    public function cautions()
    {
        return $this->hasMany(Caution::class);
    }

    public function marquerRetour(): void
    {
        $this->update(['etat' => 'rendue']);
    }

    public function marquerDistribuee(): void
    {
        $this->update(['etat' => 'distribuee']);
    }
}
