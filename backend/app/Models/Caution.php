<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Caution extends Model
{
    protected $fillable = ['client_id', 'serviette_id', 'montant', 'statut'];

    public function client()
    {
        return $this->belongsTo(Client::class);
    }

    public function serviette()
    {
        return $this->belongsTo(Serviette::class);
    }

    public function operations()
    {
        return $this->hasMany(Operation::class);
    }

    public function rembourser(): void
    {
        $this->update(['statut' => 'remboursee']);
    }

    public function confisquer(): void
    {
        $this->update(['statut' => 'confisquee']);
    }
}
