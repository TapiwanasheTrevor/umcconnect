<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Devotional extends Model
{
    use HasFactory;

    protected $fillable = [
        'author_id',
        'title',
        'date',
        'scripture_reference',
        'scripture_text',
        'reflection',
        'prayer',
        'theme',
        'tags',
        'image',
        'status',
        'published_at',
    ];

    protected function casts(): array
    {
        return [
            'date' => 'date',
            'tags' => 'array',
            'published_at' => 'datetime',
        ];
    }

    /**
     * Relationships
     */
    public function author()
    {
        return $this->belongsTo(User::class, 'author_id');
    }

    /**
     * Scopes
     */
    public function scopePublished($query)
    {
        return $query->where('status', 'published');
    }

    public function scopeForDate($query, $date)
    {
        return $query->whereDate('date', $date);
    }
}
