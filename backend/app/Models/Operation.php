<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Operation extends Model
{
    protected $fillable = ['user_id', 'caution_id', 'type', 'date', 'commentaire'];

    protected $casts = [
        'date' => 'datetime',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function caution()
    {
        return $this->belongsTo(Caution::class);
    }
}
