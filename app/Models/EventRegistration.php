<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class EventRegistration extends Model
{
    use HasFactory;

    protected $fillable = [
        'event_id',
        'user_id',
        'status',
        'payment_status',
        'payment_method',
        'payment_reference',
        'notes',
    ];

    /**
     * Relationships
     */
    public function event()
    {
        return $this->belongsTo(Event::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Scopes
     */
    public function scopeRegistered($query)
    {
        return $query->where('status', 'registered');
    }

    public function scopePaid($query)
    {
        return $query->where('payment_status', 'paid');
    }
}
