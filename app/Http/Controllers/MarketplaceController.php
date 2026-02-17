<?php

namespace App\Http\Controllers;

use App\Models\Business;
use App\Models\Society;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class MarketplaceController extends Controller
{
    /**
     * Display marketplace listing
     */
    public function index(Request $request)
    {
        $businesses = Business::with(['user.society', 'testimonies'])
            ->where('is_active', true)
            ->when($request->search, function ($query) use ($request) {
                $query->where(function ($q) use ($request) {
                    $q->where('name', 'like', "%{$request->search}%")
                        ->orWhere('description', 'like', "%{$request->search}%")
                        ->orWhere('category', 'like', "%{$request->search}%");
                });
            })
            ->when($request->category && $request->category !== 'All Categories', function ($query) use ($request) {
                $query->where('category', $request->category);
            })
            ->orderBy('is_verified', 'desc')
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(function ($business) {
                // Calculate testimony score (average)
                $testimonyScore = $business->testimonies()
                    ->where('is_approved', true)
                    ->count();

                return [
                    'id' => $business->id,
                    'name' => $business->name,
                    'description' => $business->description,
                    'category' => $business->category,
                    'location' => $business->user->society->name ?? 'Unknown',
                    'verified' => $business->is_verified,
                    'testimony_score' => $testimonyScore,
                    'testimonies_count' => $business->testimonies()->where('is_approved', true)->count(),
                    'logo' => $business->logo,
                ];
            });

        // Get unique categories
        $categories = Business::where('is_active', true)
            ->distinct()
            ->pluck('category')
            ->filter()
            ->prepend('All Categories')
            ->values()
            ->toArray();

        // Get unique locations (societies)
        $locations = Society::orderBy('name')
            ->pluck('name')
            ->prepend('All Locations')
            ->values()
            ->toArray();

        return Inertia::render('marketplace/index', [
            'businesses' => $businesses,
            'categories' => $categories,
            'locations' => $locations,
        ]);
    }

    /**
     * Show business detail
     */
    public function show(Business $business)
    {
        $business->load(['user.society', 'testimonies' => function ($query) {
            $query->where('is_approved', true)
                ->with('user')
                ->latest();
        }]);

        return Inertia::render('marketplace/show', [
            'business' => [
                'id' => $business->id,
                'name' => $business->name,
                'description' => $business->description,
                'category' => $business->category,
                'phone' => $business->phone,
                'email' => $business->email,
                'website' => $business->website,
                'address' => $business->address,
                'location' => $business->user->society->name ?? 'Unknown',
                'verified' => $business->is_verified,
                'featured' => $business->is_featured,
                'logo_url' => $business->logo,
                'images' => $business->images ? json_decode($business->images, true) : [],
                'business_hours' => $business->business_hours ? json_decode($business->business_hours, true) : null,
                'payment_methods' => $business->payment_methods ? json_decode($business->payment_methods, true) : [],
                'owner' => [
                    'id' => $business->user->id,
                    'name' => $business->user->first_name . ' ' . $business->user->last_name,
                    'society' => $business->user->society->name ?? 'Unknown',
                ],
                'testimonies' => $business->testimonies->map(function ($testimony) {
                    return [
                        'id' => $testimony->id,
                        'content' => $testimony->content,
                        'user' => [
                            'name' => $testimony->user->first_name . ' ' . $testimony->user->last_name,
                        ],
                        'created_at' => $testimony->created_at->diffForHumans(),
                    ];
                }),
            ],
        ]);
    }

    /**
     * Show create business form
     */
    public function create()
    {
        $categories = [
            'Agriculture',
            'Automotive',
            'Construction',
            'Education',
            'Food & Beverage',
            'Healthcare',
            'Professional Services',
            'Retail',
            'Technology',
            'Transportation',
            'Other',
        ];

        $paymentMethods = [
            'Cash',
            'EcoCash',
            'OneMoney',
            'InnBucks',
            'Bank Transfer',
        ];

        return Inertia::render('marketplace/create', [
            'categories' => $categories,
            'paymentMethods' => $paymentMethods,
        ]);
    }

    /**
     * Store new business
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'required|string',
            'category' => 'required|string|max:100',
            'phone' => 'required|string|max:20',
            'email' => 'nullable|email|max:255',
            'website' => 'nullable|url|max:255',
            'address' => 'required|string',
            'payment_methods' => 'nullable|array',
            'ethics_pledge' => 'required|accepted',
        ]);

        $business = Business::create([
            'user_id' => auth()->id(),
            'name' => $validated['name'],
            'description' => $validated['description'],
            'category' => $validated['category'],
            'phone' => $validated['phone'],
            'email' => $validated['email'] ?? null,
            'website' => $validated['website'] ?? null,
            'address' => $validated['address'],
            'payment_methods' => json_encode($validated['payment_methods'] ?? []),
            'is_active' => true,
            'is_verified' => false,
        ]);

        return redirect()->route('marketplace.show', $business)
            ->with('success', 'Your business has been listed! It will be verified by our team shortly.');
    }

    /**
     * Show edit business form
     */
    public function edit(Business $business)
    {
        $this->authorize('update', $business);

        $categories = [
            'Agriculture',
            'Automotive',
            'Construction',
            'Education',
            'Food & Beverage',
            'Healthcare',
            'Professional Services',
            'Retail',
            'Technology',
            'Transportation',
            'Other',
        ];

        $paymentMethods = [
            'Cash',
            'EcoCash',
            'OneMoney',
            'InnBucks',
            'Bank Transfer',
        ];

        return Inertia::render('marketplace/edit', [
            'business' => [
                'id' => $business->id,
                'name' => $business->name,
                'description' => $business->description,
                'category' => $business->category,
                'phone' => $business->phone,
                'email' => $business->email,
                'website' => $business->website,
                'address' => $business->address,
                'payment_methods' => $business->payment_methods ? json_decode($business->payment_methods, true) : [],
            ],
            'categories' => $categories,
            'paymentMethods' => $paymentMethods,
        ]);
    }

    /**
     * Update business
     */
    public function update(Request $request, Business $business)
    {
        $this->authorize('update', $business);

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'required|string',
            'category' => 'required|string|max:100',
            'phone' => 'required|string|max:20',
            'email' => 'nullable|email|max:255',
            'website' => 'nullable|url|max:255',
            'address' => 'required|string',
            'payment_methods' => 'nullable|array',
        ]);

        $business->update([
            'name' => $validated['name'],
            'description' => $validated['description'],
            'category' => $validated['category'],
            'phone' => $validated['phone'],
            'email' => $validated['email'] ?? null,
            'website' => $validated['website'] ?? null,
            'address' => $validated['address'],
            'payment_methods' => json_encode($validated['payment_methods'] ?? []),
        ]);

        return redirect()->route('marketplace.show', $business)
            ->with('success', 'Business updated successfully!');
    }

    /**
     * Delete business
     */
    public function destroy(Business $business)
    {
        $this->authorize('delete', $business);

        $business->update(['is_active' => false]);

        return redirect()->route('marketplace.index')
            ->with('success', 'Business listing removed successfully.');
    }
}
