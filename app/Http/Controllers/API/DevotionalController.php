<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Http\Resources\DevotionalResource;
use App\Models\Devotional;
use Illuminate\Http\Request;

class DevotionalController extends Controller
{
    /**
     * Get list of devotionals
     */
    public function index(Request $request)
    {
        $query = Devotional::with('author')->where('status', 'published');

        // Search
        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('scripture_reference', 'like', "%{$search}%")
                  ->orWhere('reflection', 'like', "%{$search}%");
            });
        }

        // Filter by date
        if ($request->has('date')) {
            $query->whereDate('date', $request->date);
        }

        // Filter by date range
        if ($request->has('start_date') && $request->has('end_date')) {
            $query->whereBetween('date', [$request->start_date, $request->end_date]);
        }

        // Sort
        $sortBy = $request->get('sort_by', 'date');
        $sortOrder = $request->get('sort_order', 'desc');
        $query->orderBy($sortBy, $sortOrder);

        $perPage = min($request->get('per_page', 20), 100);
        $devotionals = $query->paginate($perPage);

        return response()->json([
            'success' => true,
            'data' => DevotionalResource::collection($devotionals),
            'meta' => [
                'pagination' => [
                    'total' => $devotionals->total(),
                    'count' => $devotionals->count(),
                    'per_page' => $devotionals->perPage(),
                    'current_page' => $devotionals->currentPage(),
                    'total_pages' => $devotionals->lastPage(),
                ],
            ],
        ]);
    }

    /**
     * Get today's devotional
     */
    public function today()
    {
        $devotional = Devotional::with('author')
            ->where('status', 'published')
            ->whereDate('date', today())
            ->first();

        if (!$devotional) {
            // Fallback to most recent devotional
            $devotional = Devotional::with('author')
                ->where('status', 'published')
                ->latest('date')
                ->first();
        }

        return response()->json([
            'success' => true,
            'data' => $devotional ? new DevotionalResource($devotional) : null,
        ]);
    }

    /**
     * Get specific devotional
     */
    public function show($id)
    {
        $devotional = Devotional::with('author')->findOrFail($id);

        // Check if published or user is author/admin
        if ($devotional->status !== 'published' &&
            $devotional->author_id !== auth()->id() &&
            !auth()->user()?->is_admin) {
            return response()->json([
                'success' => false,
                'message' => 'Devotional not found',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => new DevotionalResource($devotional),
        ]);
    }

    /**
     * Create new devotional (admin only)
     */
    public function store(Request $request)
    {
        // Check if user is admin
        if (!$request->user()->is_admin) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized',
            ], 403);
        }

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'date' => 'required|date',
            'scripture_reference' => 'required|string|max:255',
            'scripture_text' => 'required|string',
            'reflection' => 'required|string',
            'prayer' => 'required|string',
            'status' => 'required|in:draft,published',
        ]);

        $validated['author_id'] = $request->user()->id;

        $devotional = Devotional::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Devotional created successfully',
            'data' => new DevotionalResource($devotional->load('author')),
        ], 201);
    }

    /**
     * Update devotional (admin only)
     */
    public function update(Request $request, $id)
    {
        $devotional = Devotional::findOrFail($id);

        // Check authorization
        if ($devotional->author_id !== $request->user()->id && !$request->user()->is_admin) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized',
            ], 403);
        }

        $validated = $request->validate([
            'title' => 'sometimes|string|max:255',
            'date' => 'sometimes|date',
            'scripture_reference' => 'sometimes|string|max:255',
            'scripture_text' => 'sometimes|string',
            'reflection' => 'sometimes|string',
            'prayer' => 'sometimes|string',
            'status' => 'sometimes|in:draft,published',
        ]);

        $devotional->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Devotional updated successfully',
            'data' => new DevotionalResource($devotional->fresh('author')),
        ]);
    }

    /**
     * Delete devotional (admin only)
     */
    public function destroy(Request $request, $id)
    {
        $devotional = Devotional::findOrFail($id);

        // Check authorization
        if (!$request->user()->is_admin) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized',
            ], 403);
        }

        $devotional->delete();

        return response()->json([
            'success' => true,
            'message' => 'Devotional deleted successfully',
        ]);
    }
}
