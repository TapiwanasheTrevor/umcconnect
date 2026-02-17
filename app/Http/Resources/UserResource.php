<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class UserResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'first_name' => $this->first_name,
            'last_name' => $this->last_name,
            'email' => $this->email,
            'phone' => $this->phone,
            'profile_image' => $this->profile_image,
            'bio' => $this->bio,
            'profession' => $this->profession,
            'skills' => $this->skills,
            'interests' => $this->interests,
            'conference' => [
                'id' => $this->conference?->id,
                'name' => $this->conference?->name,
                'code' => $this->conference?->code,
            ],
            'district' => [
                'id' => $this->district?->id,
                'name' => $this->district?->name,
                'code' => $this->district?->code,
            ],
            'circuit' => [
                'id' => $this->circuit?->id,
                'name' => $this->circuit?->name,
                'code' => $this->circuit?->code,
            ],
            'society' => [
                'id' => $this->society?->id,
                'name' => $this->society?->name,
                'code' => $this->society?->code,
            ],
            'email_verified_at' => $this->email_verified_at,
            'phone_verified_at' => $this->phone_verified_at,
            'church_verified_at' => $this->church_verified_at,
            'is_active' => $this->is_active,
            'businesses_count' => $this->businesses()->count(),
            'member_since' => $this->created_at->format('Y-m-d'),
            'created_at' => $this->created_at,
        ];
    }
}
