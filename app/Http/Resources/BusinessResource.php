<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class BusinessResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'description' => $this->description,
            'category' => $this->category,
            'subcategory' => $this->subcategory,
            'email' => $this->email,
            'phone' => $this->phone,
            'whatsapp' => $this->whatsapp,
            'website' => $this->website,
            'address' => $this->address,
            'city' => $this->city,
            'location' => [
                'lat' => $this->location_lat,
                'lng' => $this->location_lng,
            ],
            'logo' => $this->logo,
            'images' => $this->images,
            'operating_hours' => $this->operating_hours,
            'payment_methods' => [
                'ecocash' => [
                    'enabled' => $this->accepts_ecocash,
                    'number' => $this->ecocash_number,
                ],
                'onemoney' => [
                    'enabled' => $this->accepts_onemoney,
                    'number' => $this->onemoney_number,
                ],
                'innbucks' => [
                    'enabled' => $this->accepts_innbucks,
                    'number' => $this->innbucks_number,
                ],
                'cash' => [
                    'enabled' => $this->accepts_cash,
                ],
            ],
            'is_verified' => $this->is_verified,
            'is_active' => $this->is_active,
            'featured' => $this->featured,
            'ethics_pledge_signed' => $this->ethics_pledge_signed,
            'owner' => [
                'id' => $this->user->id,
                'first_name' => $this->user->first_name,
                'last_name' => $this->user->last_name,
                'profile_image' => $this->user->profile_image,
            ],
            'society' => [
                'id' => $this->user->society?->id,
                'name' => $this->user->society?->name,
            ],
            'testimonies_count' => $this->testimonies()->approved()->count(),
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}
