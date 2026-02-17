<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Business extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'name',
        'description',
        'category',
        'subcategory',
        'email',
        'phone',
        'whatsapp',
        'website',
        'address',
        'city',
        'location_lat',
        'location_lng',
        'logo',
        'images',
        'operating_hours',
        'accepts_ecocash',
        'ecocash_number',
        'accepts_onemoney',
        'onemoney_number',
        'accepts_innbucks',
        'innbucks_number',
        'accepts_cash',
        'ethics_pledge_signed',
        'ethics_pledge_signed_at',
        'is_verified',
        'is_active',
        'featured',
    ];

    protected function casts(): array
    {
        return [
            'images' => 'array',
            'operating_hours' => 'array',
            'accepts_ecocash' => 'boolean',
            'accepts_onemoney' => 'boolean',
            'accepts_innbucks' => 'boolean',
            'accepts_cash' => 'boolean',
            'ethics_pledge_signed' => 'boolean',
            'ethics_pledge_signed_at' => 'datetime',
            'is_verified' => 'boolean',
            'is_active' => 'boolean',
            'featured' => 'boolean',
            'location_lat' => 'decimal:8',
            'location_lng' => 'decimal:8',
        ];
    }

    /**
     * Relationships
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function testimonies()
    {
        return $this->hasMany(Testimony::class);
    }

    public function eventVendors()
    {
        return $this->hasMany(EventVendor::class);
    }

    /**
     * Scopes
     */
    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    public function scopeVerified($query)
    {
        return $query->where('is_verified', true);
    }

    public function scopeFeatured($query)
    {
        return $query->where('featured', true);
    }
}
