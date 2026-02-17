<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Http\Resources\UserResource;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ProfileController extends Controller
{
    /**
     * Get current user's profile
     */
    public function show(Request $request)
    {
        return response()->json([
            'success' => true,
            'data' => new UserResource($request->user()),
        ]);
    }

    /**
     * Update current user's profile
     */
    public function update(Request $request)
    {
        $user = $request->user();

        $validated = $request->validate([
            'first_name' => 'sometimes|string|max:100',
            'last_name' => 'sometimes|string|max:100',
            'phone' => 'sometimes|nullable|string|max:20|unique:users,phone,' . $user->id,
            'bio' => 'sometimes|nullable|string',
            'profession' => 'sometimes|nullable|string|max:255',
            'skills' => 'sometimes|nullable|array',
            'interests' => 'sometimes|nullable|array',
        ]);

        $user->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Profile updated successfully',
            'data' => new UserResource($user->fresh()),
        ]);
    }

    /**
     * Upload profile image
     */
    public function uploadImage(Request $request)
    {
        $request->validate([
            'image' => 'required|image|mimes:jpeg,png,jpg|max:2048',
        ]);

        $user = $request->user();

        // Delete old image if exists
        if ($user->profile_image) {
            Storage::disk('public')->delete($user->profile_image);
        }

        $path = $request->file('image')->store('profiles', 'public');

        $user->update(['profile_image' => $path]);

        return response()->json([
            'success' => true,
            'message' => 'Profile image uploaded successfully',
            'data' => [
                'profile_image' => Storage::url($path),
            ],
        ]);
    }

    /**
     * Get list of users (directory)
     */
    public function index(Request $request)
    {
        $query = User::query()->where('is_active', true);

        // Search
        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('first_name', 'like', "%{$search}%")
                  ->orWhere('last_name', 'like', "%{$search}%")
                  ->orWhere('profession', 'like', "%{$search}%");
            });
        }

        // Filter by church hierarchy
        if ($request->has('conference_id')) {
            $query->where('conference_id', $request->conference_id);
        }
        if ($request->has('district_id')) {
            $query->where('district_id', $request->district_id);
        }
        if ($request->has('circuit_id')) {
            $query->where('circuit_id', $request->circuit_id);
        }
        if ($request->has('society_id')) {
            $query->where('society_id', $request->society_id);
        }

        // Filter by profession
        if ($request->has('profession')) {
            $query->where('profession', 'like', "%{$request->profession}%");
        }

        $perPage = min($request->get('per_page', 20), 100);
        $users = $query->paginate($perPage);

        return response()->json([
            'success' => true,
            'data' => UserResource::collection($users),
            'meta' => [
                'pagination' => [
                    'total' => $users->total(),
                    'count' => $users->count(),
                    'per_page' => $users->perPage(),
                    'current_page' => $users->currentPage(),
                    'total_pages' => $users->lastPage(),
                ],
            ],
        ]);
    }

    /**
     * Get specific user's public profile
     */
    public function showUser($id)
    {
        $user = User::where('is_active', true)->findOrFail($id);

        return response()->json([
            'success' => true,
            'data' => new UserResource($user),
        ]);
    }
}
