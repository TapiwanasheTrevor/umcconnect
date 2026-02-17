<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Discussion extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'title',
        'content',
        'category',
        'visibility',
        'conference_id',
        'district_id',
        'circuit_id',
        'society_id',
        'views_count',
        'is_pinned',
        'is_locked',
    ];

    protected function casts(): array
    {
        return [
            'views_count' => 'integer',
            'is_pinned' => 'boolean',
            'is_locked' => 'boolean',
        ];
    }

    /**
     * Relationships
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function conference()
    {
        return $this->belongsTo(Conference::class);
    }

    public function district()
    {
        return $this->belongsTo(District::class);
    }

    public function circuit()
    {
        return $this->belongsTo(Circuit::class);
    }

    public function society()
    {
        return $this->belongsTo(Society::class);
    }

    public function replies()
    {
        return $this->hasMany(DiscussionReply::class);
    }

    /**
     * Scopes
     */
    public function scopePinned($query)
    {
        return $query->where('is_pinned', true);
    }

    public function scopeUnlocked($query)
    {
        return $query->where('is_locked', false);
    }

    /**
     * Methods
     */
    public function incrementViews()
    {
        $this->increment('views_count');
    }
}
