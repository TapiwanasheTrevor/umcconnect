<?php

namespace App\Http\Controllers;

use App\Models\PrayerRequest;
use App\Models\PrayerSupport;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PrayerRequestController extends Controller
{
    public function index(Request $request)
    {
        $prayerRequests = PrayerRequest::with(['user', 'supports'])
            ->where('visibility', 'public')
            ->when($request->category, function ($query) use ($request) {
                $query->where('category', $request->category);
            })
            ->when($request->status, function ($query) use ($request) {
                $query->where('status', $request->status);
            })
            ->latest()
            ->get()
            ->map(function ($pr) {
                return [
                    'id' => $pr->id,
                    'title' => $pr->title,
                    'request' => $pr->request,
                    'category' => $pr->category,
                    'status' => $pr->status,
                    'is_anonymous' => $pr->is_anonymous,
                    'user' => [
                        'id' => $pr->user->id,
                        'name' => $pr->is_anonymous
                            ? 'Anonymous'
                            : $pr->user->first_name . ' ' . $pr->user->last_name,
                    ],
                    'supports_count' => $pr->supports->count(),
                    'answered_testimony' => $pr->answered_testimony,
                    'created_at' => $pr->created_at->diffForHumans(),
                ];
            });

        $categories = PrayerRequest::where('visibility', 'public')
            ->distinct()
            ->pluck('category')
            ->filter()
            ->values();

        return Inertia::render('prayer-requests/index', [
            'prayerRequests' => $prayerRequests,
            'categories' => $categories,
        ]);
    }

    public function show(PrayerRequest $prayerRequest)
    {
        $prayerRequest->load(['user', 'supports.user']);

        $hasSupported = auth()->check() && PrayerSupport::where('prayer_request_id', $prayerRequest->id)
            ->where('user_id', auth()->id())
            ->exists();

        return Inertia::render('prayer-requests/show', [
            'prayerRequest' => [
                'id' => $prayerRequest->id,
                'title' => $prayerRequest->title,
                'request' => $prayerRequest->request,
                'category' => $prayerRequest->category,
                'status' => $prayerRequest->status,
                'is_anonymous' => $prayerRequest->is_anonymous,
                'user' => [
                    'id' => $prayerRequest->user->id,
                    'name' => $prayerRequest->is_anonymous
                        ? 'Anonymous'
                        : $prayerRequest->user->first_name . ' ' . $prayerRequest->user->last_name,
                ],
                'supports' => $prayerRequest->supports->map(function ($support) {
                    return [
                        'id' => $support->id,
                        'message' => $support->message,
                        'user' => [
                            'id' => $support->user->id,
                            'name' => $support->user->first_name . ' ' . $support->user->last_name,
                        ],
                        'created_at' => $support->created_at->diffForHumans(),
                    ];
                }),
                'supports_count' => $prayerRequest->supports->count(),
                'answered_testimony' => $prayerRequest->answered_testimony,
                'answered_at' => $prayerRequest->answered_at?->diffForHumans(),
                'created_at' => $prayerRequest->created_at->diffForHumans(),
                'has_supported' => $hasSupported,
            ],
        ]);
    }

    public function create()
    {
        $categories = [
            'Health',
            'Financial',
            'Family',
            'Guidance',
            'Personal',
            'Community',
            'Spiritual',
            'Other',
        ];

        return Inertia::render('prayer-requests/create', [
            'categories' => $categories,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'request' => 'required|string',
            'category' => 'required|string|max:100',
            'is_anonymous' => 'boolean',
        ]);

        $prayerRequest = PrayerRequest::create([
            'user_id' => auth()->id(),
            'title' => $validated['title'],
            'request' => $validated['request'],
            'category' => $validated['category'],
            'is_anonymous' => $validated['is_anonymous'] ?? false,
            'visibility' => 'public',
            'status' => 'active',
        ]);

        return redirect()->route('prayer-requests.show', $prayerRequest)
            ->with('success', 'Prayer request submitted. The church family is with you!');
    }

    public function support(Request $request, PrayerRequest $prayerRequest)
    {
        $validated = $request->validate([
            'message' => 'required|string|max:500',
        ]);

        if (PrayerSupport::where('prayer_request_id', $prayerRequest->id)
            ->where('user_id', auth()->id())
            ->exists()) {
            return back()->with('error', 'You have already supported this prayer request.');
        }

        PrayerSupport::create([
            'prayer_request_id' => $prayerRequest->id,
            'user_id' => auth()->id(),
            'message' => $validated['message'],
        ]);

        return back()->with('success', 'Thank you for your prayer support!');
    }
}
