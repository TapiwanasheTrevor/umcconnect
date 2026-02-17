<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Event extends Model
{
    use HasFactory;

    protected $fillable = [
        'organizer_id',
        'title',
        'description',
        'category',
        'start_date',
        'end_date',
        'timezone',
        'is_online',
        'meeting_link',
        'venue_name',
        'venue_address',
        'location_lat',
        'location_lng',
        'requires_registration',
        'max_attendees',
        'registration_deadline',
        'registration_fee',
        'allows_vendors',
        'vendor_application_deadline',
        'vendor_booth_fee',
        'max_vendor_booths',
        'banner_image',
        'images',
        'conference_id',
        'district_id',
        'circuit_id',
        'society_id',
        'visibility',
        'status',
        'is_featured',
    ];

    protected function casts(): array
    {
        return [
            'start_date' => 'datetime',
            'end_date' => 'datetime',
            'registration_deadline' => 'datetime',
            'vendor_application_deadline' => 'datetime',
            'is_online' => 'boolean',
            'requires_registration' => 'boolean',
            'allows_vendors' => 'boolean',
            'is_featured' => 'boolean',
            'images' => 'array',
            'registration_fee' => 'decimal:2',
            'vendor_booth_fee' => 'decimal:2',
            'location_lat' => 'decimal:8',
            'location_lng' => 'decimal:8',
        ];
    }

    /**
     * Relationships
     */
    public function organizer()
    {
        return $this->belongsTo(User::class, 'organizer_id');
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

    public function registrations()
    {
        return $this->hasMany(EventRegistration::class);
    }

    public function vendors()
    {
        return $this->hasMany(EventVendor::class);
    }

    /**
     * Scopes
     */
    public function scopePublished($query)
    {
        return $query->where('status', 'published');
    }

    public function scopeUpcoming($query)
    {
        return $query->where('start_date', '>', now())
                    ->where('status', 'published');
    }

    public function scopeFeatured($query)
    {
        return $query->where('is_featured', true);
    }
}
