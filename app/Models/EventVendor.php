<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class EventVendor extends Model
{
    use HasFactory;

    protected $fillable = [
        'event_id',
        'business_id',
        'user_id',
        'application_status',
        'booth_number',
        'booth_size',
        'products_description',
        'payment_status',
        'payment_method',
        'payment_reference',
        'reviewed_by_id',
        'reviewed_at',
        'rejection_reason',
    ];

    protected function casts(): array
    {
        return [
            'reviewed_at' => 'datetime',
        ];
    }

    /**
     * Relationships
     */
    public function event()
    {
        return $this->belongsTo(Event::class);
    }

    public function business()
    {
        return $this->belongsTo(Business::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function reviewedBy()
    {
        return $this->belongsTo(User::class, 'reviewed_by_id');
    }

    /**
     * Scopes
     */
    public function scopeApproved($query)
    {
        return $query->where('application_status', 'approved');
    }

    public function scopePending($query)
    {
        return $query->where('application_status', 'pending');
    }
}
