<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Http\Resources\PrayerRequestResource;
use App\Models\PrayerRequest;
use App\Models\PrayerSupport;
use Illuminate\Http\Request;

class PrayerRequestController extends Controller
{
    /**
     * Get list of prayer requests
     */
    public function index(Request $request)
    {
        $query = PrayerRequest::with(['user', 'supports'])
            ->where(function ($q) {
                $q->where('visibility', 'public')
                  ->orWhere('visibility', 'members');
            })
            ->where('status', 'active');

        // Search
        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('request', 'like', "%{$search}%")
                  ->orWhere('category', 'like', "%{$search}%");
            });
        }

        // Filter by category
        if ($request->has('category')) {
            $query->where('category', $request->category);
        }

        // Filter by status
        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        // Filter user's own requests
        if ($request->has('my_requests') && $request->boolean('my_requests')) {
            $query->where('user_id', $request->user()->id);
        }

        // Sort
        $sortBy = $request->get('sort_by', 'created_at');
        $sortOrder = $request->get('sort_order', 'desc');
        $query->orderBy($sortBy, $sortOrder);

        $perPage = min($request->get('per_page', 20), 100);
        $prayerRequests = $query->paginate($perPage);

        return response()->json([
            'success' => true,
            'data' => PrayerRequestResource::collection($prayerRequests),
            'meta' => [
                'pagination' => [
                    'total' => $prayerRequests->total(),
                    'count' => $prayerRequests->count(),
                    'per_page' => $prayerRequests->perPage(),
                    'current_page' => $prayerRequests->currentPage(),
                    'total_pages' => $prayerRequests->lastPage(),
                ],
            ],
        ]);
    }

    /**
     * Get specific prayer request
     */
    public function show($id)
    {
        $prayerRequest = PrayerRequest::with(['user', 'supports.user'])->findOrFail($id);

        // Check visibility
        if ($prayerRequest->visibility === 'private' &&
            $prayerRequest->user_id !== auth()->id() &&
            !auth()->user()?->is_admin) {
            return response()->json([
                'success' => false,
                'message' => 'Prayer request not found',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => new PrayerRequestResource($prayerRequest),
        ]);
    }

    /**
     * Create new prayer request
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'request' => 'required|string',
            'category' => 'nullable|string|max:100',
            'is_anonymous' => 'required|boolean',
            'visibility' => 'required|in:public,members,private',
        ]);

        $validated['user_id'] = $request->user()->id;
        $validated['status'] = 'active';

        $prayerRequest = PrayerRequest::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Prayer request submitted successfully',
            'data' => new PrayerRequestResource($prayerRequest->load('user')),
        ], 201);
    }

    /**
     * Update prayer request
     */
    public function update(Request $request, $id)
    {
        $prayerRequest = PrayerRequest::findOrFail($id);

        // Check authorization
        if ($prayerRequest->user_id !== $request->user()->id) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized',
            ], 403);
        }

        $validated = $request->validate([
            'request' => 'sometimes|string',
            'category' => 'nullable|string|max:100',
            'is_anonymous' => 'sometimes|boolean',
            'visibility' => 'sometimes|in:public,members,private',
            'status' => 'sometimes|in:active,answered,archived',
            'answered_testimony' => 'nullable|string',
        ]);

        $prayerRequest->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Prayer request updated successfully',
            'data' => new PrayerRequestResource($prayerRequest->fresh('user')),
        ]);
    }

    /**
     * Delete prayer request
     */
    public function destroy(Request $request, $id)
    {
        $prayerRequest = PrayerRequest::findOrFail($id);

        // Check authorization
        if ($prayerRequest->user_id !== $request->user()->id && !$request->user()->is_admin) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized',
            ], 403);
        }

        $prayerRequest->delete();

        return response()->json([
            'success' => true,
            'message' => 'Prayer request deleted successfully',
        ]);
    }

    /**
     * Support a prayer request
     */
    public function support(Request $request, $id)
    {
        $prayerRequest = PrayerRequest::findOrFail($id);

        // Check if already supported
        $existingSupport = PrayerSupport::where('prayer_request_id', $id)
            ->where('user_id', $request->user()->id)
            ->first();

        if ($existingSupport) {
            return response()->json([
                'success' => false,
                'message' => 'You have already supported this prayer request',
            ], 422);
        }

        $validated = $request->validate([
            'message' => 'nullable|string',
        ]);

        $support = PrayerSupport::create([
            'prayer_request_id' => $id,
            'user_id' => $request->user()->id,
            'message' => $validated['message'] ?? null,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Prayer support added successfully',
            'data' => $support->load('user'),
        ], 201);
    }

    /**
     * Remove support from a prayer request
     */
    public function removeSupport(Request $request, $id)
    {
        $support = PrayerSupport::where('prayer_request_id', $id)
            ->where('user_id', $request->user()->id)
            ->firstOrFail();

        $support->delete();

        return response()->json([
            'success' => true,
            'message' => 'Prayer support removed successfully',
        ]);
    }
}
