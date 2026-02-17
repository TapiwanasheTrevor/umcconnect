<?php

namespace App\Http\Controllers;

use App\Models\Devotional;
use App\Models\PrayerRequest;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CommunityController extends Controller
{
    /**
     * Display community hub with devotionals and prayer requests
     */
    public function index(Request $request)
    {
        // Get today's devotional
        $devotional = Devotional::whereDate('date', today())
            ->first();

        // Get recent prayer requests
        $prayerRequests = PrayerRequest::with(['user', 'supports'])
            ->where('is_approved', true)
            ->latest()
            ->take(10)
            ->get()
            ->map(function ($request) {
                return [
                    'id' => $request->id,
                    'title' => $request->title,
                    'category' => $request->category,
                    'content' => $request->content,
                    'user' => [
                        'name' => $request->is_anonymous
                            ? 'Anonymous'
                            : $request->user->first_name . ' ' . $request->user->last_name,
                    ],
                    'supports_count' => $request->supports()->count(),
                    'created_at' => $request->created_at->diffForHumans(),
                ];
            });

        return Inertia::render('community', [
            'devotional' => $devotional ? [
                'id' => $devotional->id,
                'title' => $devotional->title,
                'scripture_reference' => $devotional->scripture_reference,
                'scripture_text' => $devotional->scripture_text,
                'date' => $devotional->date->format('Y-m-d'),
            ] : null,
            'prayer_requests' => $prayerRequests,
        ]);
    }
}
