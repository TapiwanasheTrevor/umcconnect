<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class MemberController extends Controller
{
    /**
     * Display members directory
     */
    public function index(Request $request)
    {
        $members = User::with(['society', 'businesses'])
            ->where('is_active', true)
            ->when(auth()->check(), fn ($query) => $query->where('id', '!=', auth()->id()))
            ->when($request->search, function ($query) use ($request) {
                $query->where(function ($q) use ($request) {
                    $q->where('first_name', 'like', "%{$request->search}%")
                        ->orWhere('last_name', 'like', "%{$request->search}%")
                        ->orWhere('profession', 'like', "%{$request->search}%")
                        ->orWhere('skills', 'like', "%{$request->search}%");
                });
            })
            ->orderBy('first_name')
            ->get()
            ->map(function ($user) {
                $skills = is_array($user->skills) ? $user->skills : [];

                return [
                    'id' => $user->id,
                    'first_name' => $user->first_name,
                    'last_name' => $user->last_name,
                    'profile_image' => $user->profile_image,
                    'profession' => $user->profession,
                    'society_name' => $user->society->name ?? 'Unknown',
                    'skills' => $skills,
                    'businesses_count' => $user->businesses()->where('is_active', true)->count(),
                ];
            });

        return Inertia::render('members/index', [
            'members' => $members,
        ]);
    }

    /**
     * Show member profile
     */
    public function show(User $user)
    {
        $user->load([
            'society.circuit.district.conference',
            'businesses' => function ($query) {
                $query->where('is_active', true)->with('testimonies');
            },
        ]);

        $skills = is_array($user->skills) ? $user->skills : [];

        return Inertia::render('members/show', [
            'member' => [
                'id' => $user->id,
                'first_name' => $user->first_name,
                'last_name' => $user->last_name,
                'email' => $user->email,
                'phone' => $user->phone,
                'profile_image' => $user->profile_image,
                'bio' => $user->bio,
                'profession' => $user->profession,
                'skills' => $skills,
                'linkedin_url' => $user->linkedin_url,
                'website_url' => $user->website_url,
                'society' => [
                    'name' => $user->society->name ?? 'Unknown',
                    'circuit' => $user->society->circuit->name ?? null,
                    'district' => $user->society->circuit->district->name ?? null,
                    'conference' => $user->society->circuit->district->conference->name ?? null,
                ],
                'businesses' => $user->businesses->map(function ($business) {
                    return [
                        'id' => $business->id,
                        'name' => $business->name,
                        'description' => $business->description,
                        'category' => $business->category,
                        'verified' => $business->is_verified,
                        'testimonies_count' => $business->testimonies()->where('is_approved', true)->count(),
                    ];
                }),
                'joined_at' => $user->created_at->format('F Y'),
            ],
        ]);
    }
}
