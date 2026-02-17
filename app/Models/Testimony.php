<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Testimony extends Model
{
    use HasFactory;

    protected $fillable = [
        'business_id',
        'user_id',
        'title',
        'content',
        'is_trustworthy',
        'is_quality_service',
        'is_fair_pricing',
        'is_timely',
        'would_recommend',
        'is_approved',
        'approved_by_id',
        'approved_at',
    ];

    protected function casts(): array
    {
        return [
            'is_trustworthy' => 'boolean',
            'is_quality_service' => 'boolean',
            'is_fair_pricing' => 'boolean',
            'is_timely' => 'boolean',
            'would_recommend' => 'boolean',
            'is_approved' => 'boolean',
            'approved_at' => 'datetime',
        ];
    }

    /**
     * Relationships
     */
    public function business()
    {
        return $this->belongsTo(Business::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function approvedBy()
    {
        return $this->belongsTo(User::class, 'approved_by_id');
    }

    /**
     * Scopes
     */
    public function scopeApproved($query)
    {
        return $query->where('is_approved', true);
    }

    /**
     * Accessors
     */
    public function getPositiveScoreAttribute()
    {
        $total = 5;
        $positive = 0;
        
        if ($this->is_trustworthy) $positive++;
        if ($this->is_quality_service) $positive++;
        if ($this->is_fair_pricing) $positive++;
        if ($this->is_timely) $positive++;
        if ($this->would_recommend) $positive++;
        
        return round(($positive / $total) * 100);
    }
}
