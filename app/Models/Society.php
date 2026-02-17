<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Society extends Model
{
    use HasFactory;

    protected $fillable = [
        'circuit_id',
        'name',
        'code',
        'address',
        'location_lat',
        'location_lng',
        'steward_id',
    ];

    protected function casts(): array
    {
        return [
            'location_lat' => 'decimal:8',
            'location_lng' => 'decimal:8',
        ];
    }

    /**
     * Relationships
     */
    public function circuit()
    {
        return $this->belongsTo(Circuit::class);
    }

    public function steward()
    {
        return $this->belongsTo(User::class, 'steward_id');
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
