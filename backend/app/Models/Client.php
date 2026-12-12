<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Client extends Model
{
    protected $fillable = ['nom', 'chambre', 'telephone'];

    public function cautions()
    {
        return $this->hasMany(Caution::class);
    }
}
