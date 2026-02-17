<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Http\Resources\BusinessResource;
use App\Http\Resources\TestimonyResource;
use App\Models\Business;
use App\Models\Testimony;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class BusinessController extends Controller
{
    /**
     * Get list of businesses (marketplace)
     */
    public function index(Request $request)
    {
        $query = Business::with('user.society')->where('is_active', true);

        // Search
        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%")
                  ->orWhere('category', 'like', "%{$search}%");
            });
        }

        // Filter by category
        if ($request->has('category')) {
            $query->where('category', $request->category);
        }

        // Filter by subcategory
        if ($request->has('subcategory')) {
            $query->where('subcategory', $request->subcategory);
        }

        // Filter by city
        if ($request->has('city')) {
            $query->where('city', 'like', "%{$request->city}%");
        }

        // Filter by verification status
        if ($request->has('is_verified')) {
            $query->where('is_verified', $request->boolean('is_verified'));
        }

        // Filter featured
        if ($request->has('featured')) {
            $query->where('featured', $request->boolean('featured'));
        }

        // Filter by ethics pledge
        if ($request->has('ethics_pledge_signed')) {
            $query->where('ethics_pledge_signed', $request->boolean('ethics_pledge_signed'));
        }

        // Sort
        $sortBy = $request->get('sort_by', 'created_at');
        $sortOrder = $request->get('sort_order', 'desc');
        $query->orderBy($sortBy, $sortOrder);

        $perPage = min($request->get('per_page', 20), 100);
        $businesses = $query->paginate($perPage);

        return response()->json([
            'success' => true,
            'data' => BusinessResource::collection($businesses),
            'meta' => [
                'pagination' => [
                    'total' => $businesses->total(),
                    'count' => $businesses->count(),
                    'per_page' => $businesses->perPage(),
                    'current_page' => $businesses->currentPage(),
                    'total_pages' => $businesses->lastPage(),
                ],
            ],
        ]);
    }

    /**
     * Get specific business details
     */
    public function show($id)
    {
        $business = Business::with(['user.society', 'testimonies.user'])
            ->where('is_active', true)
            ->findOrFail($id);

        return response()->json([
            'success' => true,
            'data' => new BusinessResource($business),
        ]);
    }

    /**
     * Create new business listing
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'required|string',
            'category' => 'required|string|max:100',
            'subcategory' => 'nullable|string|max:100',
            'email' => 'nullable|email|max:255',
            'phone' => 'nullable|string|max:20',
            'whatsapp' => 'nullable|string|max:20',
            'website' => 'nullable|url|max:255',
            'address' => 'nullable|string',
            'city' => 'nullable|string|max:100',
            'location_lat' => 'nullable|numeric|between:-90,90',
            'location_lng' => 'nullable|numeric|between:-180,180',
            'operating_hours' => 'nullable|array',
            'accepts_ecocash' => 'boolean',
            'ecocash_number' => 'nullable|string|max:20',
            'accepts_onemoney' => 'boolean',
            'onemoney_number' => 'nullable|string|max:20',
            'accepts_innbucks' => 'boolean',
            'innbucks_number' => 'nullable|string|max:20',
            'accepts_cash' => 'boolean',
            'ethics_pledge_signed' => 'required|boolean|accepted',
        ]);

        $validated['user_id'] = $request->user()->id;
        $validated['ethics_pledge_signed_at'] = $validated['ethics_pledge_signed'] ? now() : null;

        $business = Business::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Business created successfully',
            'data' => new BusinessResource($business->load('user.society')),
        ], 201);
    }

    /**
     * Update business listing
     */
    public function update(Request $request, $id)
    {
        $business = Business::findOrFail($id);

        // Check authorization
        if ($business->user_id !== $request->user()->id && !$request->user()->is_admin) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized',
            ], 403);
        }

        $validated = $request->validate([
            'name' => 'sometimes|string|max:255',
            'description' => 'sometimes|string',
            'category' => 'sometimes|string|max:100',
            'subcategory' => 'nullable|string|max:100',
            'email' => 'nullable|email|max:255',
            'phone' => 'nullable|string|max:20',
            'whatsapp' => 'nullable|string|max:20',
            'website' => 'nullable|url|max:255',
            'address' => 'nullable|string',
            'city' => 'nullable|string|max:100',
            'location_lat' => 'nullable|numeric|between:-90,90',
            'location_lng' => 'nullable|numeric|between:-180,180',
            'operating_hours' => 'nullable|array',
            'accepts_ecocash' => 'boolean',
            'ecocash_number' => 'nullable|string|max:20',
            'accepts_onemoney' => 'boolean',
            'onemoney_number' => 'nullable|string|max:20',
            'accepts_innbucks' => 'boolean',
            'innbucks_number' => 'nullable|string|max:20',
            'accepts_cash' => 'boolean',
            'is_active' => 'sometimes|boolean',
        ]);

        $business->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Business updated successfully',
            'data' => new BusinessResource($business->fresh(['user.society'])),
        ]);
    }

    /**
     * Delete business listing
     */
    public function destroy(Request $request, $id)
    {
        $business = Business::findOrFail($id);

        // Check authorization
        if ($business->user_id !== $request->user()->id && !$request->user()->is_admin) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized',
            ], 403);
        }

        // Delete associated images from storage
        if ($business->logo) {
            Storage::disk('public')->delete($business->logo);
        }
        if ($business->images) {
            foreach ($business->images as $image) {
                Storage::disk('public')->delete($image);
            }
        }

        $business->delete();

        return response()->json([
            'success' => true,
            'message' => 'Business deleted successfully',
        ]);
    }

    /**
     * Upload business logo
     */
    public function uploadLogo(Request $request, $id)
    {
        $request->validate([
            'logo' => 'required|image|mimes:jpeg,png,jpg|max:2048',
        ]);

        $business = Business::findOrFail($id);

        // Check authorization
        if ($business->user_id !== $request->user()->id) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized',
            ], 403);
        }

        // Delete old logo if exists
        if ($business->logo) {
            Storage::disk('public')->delete($business->logo);
        }

        $path = $request->file('logo')->store('businesses/logos', 'public');

        $business->update(['logo' => $path]);

        return response()->json([
            'success' => true,
            'message' => 'Logo uploaded successfully',
            'data' => [
                'logo' => Storage::url($path),
            ],
        ]);
    }

    /**
     * Upload business images
     */
    public function uploadImages(Request $request, $id)
    {
        $request->validate([
            'images' => 'required|array|max:5',
            'images.*' => 'image|mimes:jpeg,png,jpg|max:2048',
        ]);

        $business = Business::findOrFail($id);

        // Check authorization
        if ($business->user_id !== $request->user()->id) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized',
            ], 403);
        }

        $uploadedImages = [];
        foreach ($request->file('images') as $image) {
            $path = $image->store('businesses/images', 'public');
            $uploadedImages[] = $path;
        }

        // Merge with existing images
        $existingImages = $business->images ?? [];
        $allImages = array_merge($existingImages, $uploadedImages);

        $business->update(['images' => $allImages]);

        return response()->json([
            'success' => true,
            'message' => 'Images uploaded successfully',
            'data' => [
                'images' => array_map(fn($path) => Storage::url($path), $uploadedImages),
            ],
        ]);
    }

    /**
     * Get testimonies for a business
     */
    public function getTestimonies($id)
    {
        $business = Business::findOrFail($id);

        $testimonies = $business->testimonies()
            ->with('user')
            ->approved()
            ->latest()
            ->paginate(20);

        return response()->json([
            'success' => true,
            'data' => TestimonyResource::collection($testimonies),
            'meta' => [
                'pagination' => [
                    'total' => $testimonies->total(),
                    'count' => $testimonies->count(),
                    'per_page' => $testimonies->perPage(),
                    'current_page' => $testimonies->currentPage(),
                    'total_pages' => $testimonies->lastPage(),
                ],
            ],
        ]);
    }

    /**
     * Submit testimony for a business
     */
    public function storeTestimony(Request $request, $id)
    {
        $business = Business::findOrFail($id);

        // Prevent self-testimonies
        if ($business->user_id === $request->user()->id) {
            return response()->json([
                'success' => false,
                'message' => 'You cannot submit a testimony for your own business',
            ], 422);
        }

        // Check if user already submitted a testimony
        $existingTestimony = Testimony::where('business_id', $id)
            ->where('user_id', $request->user()->id)
            ->first();

        if ($existingTestimony) {
            return response()->json([
                'success' => false,
                'message' => 'You have already submitted a testimony for this business',
            ], 422);
        }

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'is_trustworthy' => 'required|boolean',
            'is_quality_service' => 'required|boolean',
            'is_fair_pricing' => 'required|boolean',
            'is_timely' => 'required|boolean',
            'would_recommend' => 'required|boolean',
        ]);

        $validated['business_id'] = $id;
        $validated['user_id'] = $request->user()->id;

        $testimony = Testimony::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Testimony submitted successfully. It will be reviewed before being published.',
            'data' => new TestimonyResource($testimony->load('user')),
        ], 201);
    }
}
