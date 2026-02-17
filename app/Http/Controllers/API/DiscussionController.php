<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Http\Resources\DiscussionResource;
use App\Models\Discussion;
use App\Models\DiscussionReply;
use Illuminate\Http\Request;

class DiscussionController extends Controller
{
    /**
     * Get list of discussions
     */
    public function index(Request $request)
    {
        $query = Discussion::with(['user', 'replies'])
            ->where(function ($q) use ($request) {
                $q->where('visibility', 'public')
                  ->orWhere('visibility', 'members');
            });

        // Search
        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('content', 'like', "%{$search}%");
            });
        }

        // Filter by category
        if ($request->has('category')) {
            $query->where('category', $request->category);
        }

        // Filter pinned discussions
        if ($request->has('is_pinned') && $request->boolean('is_pinned')) {
            $query->pinned();
        }

        // Filter unlocked discussions
        if ($request->has('is_locked') && !$request->boolean('is_locked')) {
            $query->unlocked();
        }

        // Filter by user
        if ($request->has('user_id')) {
            $query->where('user_id', $request->user_id);
        }

        // Sort
        $sortBy = $request->get('sort_by', 'created_at');
        $sortOrder = $request->get('sort_order', 'desc');

        // Always show pinned discussions first
        $query->orderBy('is_pinned', 'desc')
              ->orderBy($sortBy, $sortOrder);

        $perPage = min($request->get('per_page', 20), 100);
        $discussions = $query->paginate($perPage);

        return response()->json([
            'success' => true,
            'data' => DiscussionResource::collection($discussions),
            'meta' => [
                'pagination' => [
                    'total' => $discussions->total(),
                    'count' => $discussions->count(),
                    'per_page' => $discussions->perPage(),
                    'current_page' => $discussions->currentPage(),
                    'total_pages' => $discussions->lastPage(),
                ],
            ],
        ]);
    }

    /**
     * Get specific discussion with replies
     */
    public function show($id)
    {
        $discussion = Discussion::with(['user', 'replies.user', 'replies.replies.user'])
            ->findOrFail($id);

        // Increment views
        $discussion->incrementViews();

        // Check visibility
        if ($discussion->visibility === 'private' &&
            $discussion->user_id !== auth()->id() &&
            !auth()->user()?->is_admin) {
            return response()->json([
                'success' => false,
                'message' => 'Discussion not found',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => new DiscussionResource($discussion),
        ]);
    }

    /**
     * Create new discussion
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'category' => 'required|string|max:100',
            'visibility' => 'required|in:public,members,private',
        ]);

        $validated['user_id'] = $request->user()->id;
        $validated['views_count'] = 0;
        $validated['is_pinned'] = false;
        $validated['is_locked'] = false;

        $discussion = Discussion::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Discussion created successfully',
            'data' => new DiscussionResource($discussion->load('user')),
        ], 201);
    }

    /**
     * Update discussion
     */
    public function update(Request $request, $id)
    {
        $discussion = Discussion::findOrFail($id);

        // Check authorization
        if ($discussion->user_id !== $request->user()->id && !$request->user()->is_admin) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized',
            ], 403);
        }

        $validated = $request->validate([
            'title' => 'sometimes|string|max:255',
            'content' => 'sometimes|string',
            'category' => 'sometimes|string|max:100',
            'visibility' => 'sometimes|in:public,members,private',
        ]);

        // Only admins can pin/unpin or lock/unlock
        if ($request->user()->is_admin) {
            if ($request->has('is_pinned')) {
                $validated['is_pinned'] = $request->boolean('is_pinned');
            }
            if ($request->has('is_locked')) {
                $validated['is_locked'] = $request->boolean('is_locked');
            }
        }

        $discussion->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Discussion updated successfully',
            'data' => new DiscussionResource($discussion->fresh('user')),
        ]);
    }

    /**
     * Delete discussion
     */
    public function destroy(Request $request, $id)
    {
        $discussion = Discussion::findOrFail($id);

        // Check authorization
        if ($discussion->user_id !== $request->user()->id && !$request->user()->is_admin) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized',
            ], 403);
        }

        $discussion->delete();

        return response()->json([
            'success' => true,
            'message' => 'Discussion deleted successfully',
        ]);
    }

    /**
     * Reply to a discussion
     */
    public function reply(Request $request, $id)
    {
        $discussion = Discussion::findOrFail($id);

        // Check if discussion is locked
        if ($discussion->is_locked && !$request->user()->is_admin) {
            return response()->json([
                'success' => false,
                'message' => 'This discussion is locked',
            ], 422);
        }

        $validated = $request->validate([
            'content' => 'required|string',
            'parent_reply_id' => 'nullable|exists:discussion_replies,id',
        ]);

        $validated['discussion_id'] = $id;
        $validated['user_id'] = $request->user()->id;

        $reply = DiscussionReply::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Reply added successfully',
            'data' => $reply->load('user'),
        ], 201);
    }

    /**
     * Update a reply
     */
    public function updateReply(Request $request, $discussionId, $replyId)
    {
        $reply = DiscussionReply::where('discussion_id', $discussionId)
            ->findOrFail($replyId);

        // Check authorization
        if ($reply->user_id !== $request->user()->id && !$request->user()->is_admin) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized',
            ], 403);
        }

        $validated = $request->validate([
            'content' => 'required|string',
        ]);

        $reply->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Reply updated successfully',
            'data' => $reply->fresh('user'),
        ]);
    }

    /**
     * Delete a reply
     */
    public function deleteReply(Request $request, $discussionId, $replyId)
    {
        $reply = DiscussionReply::where('discussion_id', $discussionId)
            ->findOrFail($replyId);

        // Check authorization
        if ($reply->user_id !== $request->user()->id && !$request->user()->is_admin) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized',
            ], 403);
        }

        $reply->delete();

        return response()->json([
            'success' => true,
            'message' => 'Reply deleted successfully',
        ]);
    }
}
