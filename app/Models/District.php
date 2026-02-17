<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class District extends Model
{
    use HasFactory;

    protected $fillable = [
        'conference_id',
        'name',
        'code',
        'description',
        'superintendent_id',
    ];

    /**
     * Relationships
     */
    public function conference()
    {
        return $this->belongsTo(Conference::class);
    }

    public function superintendent()
    {
        return $this->belongsTo(User::class, 'superintendent_id');
    }

    public function circuits()
    {
        return $this->hasMany(Circuit::class);
    }

    public function users()
    {
        return $this->hasMany(User::class);
    }

    public function events()
    {
        return $this->hasMany(Event::class);
    }
}
