<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PrayerRequest extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'title',
        'request',
        'category',
        'is_anonymous',
        'visibility',
        'status',
        'answered_testimony',
        'answered_at',
    ];

    protected function casts(): array
    {
        return [
            'is_anonymous' => 'boolean',
            'answered_at' => 'datetime',
        ];
    }

    /**
     * Relationships
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function supports()
    {
        return $this->hasMany(PrayerSupport::class);
    }

    /**
     * Scopes
     */
    public function scopeActive($query)
    {
        return $query->where('status', 'active');
    }

    public function scopeAnswered($query)
    {
        return $query->where('status', 'answered');
    }

    /**
     * Accessors
     */
    public function getSupportsCountAttribute()
    {
        return $this->supports()->count();
    }
}
