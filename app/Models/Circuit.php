<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Circuit extends Model
{
    use HasFactory;

    protected $fillable = [
        'district_id',
        'name',
        'code',
        'description',
        'superintendent_id',
    ];

    /**
     * Relationships
     */
    public function district()
    {
        return $this->belongsTo(District::class);
    }

    public function superintendent()
    {
        return $this->belongsTo(User::class, 'superintendent_id');
    }

    public function societies()
    {
        return $this->hasMany(Society::class);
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
