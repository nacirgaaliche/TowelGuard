<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, Notifiable;

    protected $fillable = ['nom', 'email', 'password', 'role'];

    protected $hidden = ['password', 'remember_token'];

    public function operations()
    {
        return $this->hasMany(Operation::class);
    }

    public function isReceptionniste(): bool { return $this->role === 'receptionniste'; }
    public function isAgentPiscine(): bool { return $this->role === 'agent_piscine'; }
    public function isDirecteur(): bool { return $this->role === 'directeur'; }
    public function isControleur(): bool { return $this->role === 'controleur'; }
}
