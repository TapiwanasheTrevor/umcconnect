<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class MessageController extends Controller
{
    /**
     * Display messages inbox
     *
     * Note: Messages are stored in Firestore, not Laravel database
     * This controller serves the page, frontend handles Firestore operations
     */
    public function index(Request $request)
    {
        // Get all users for potential conversations (excluding current user)
        $users = User::where('id', '!=', auth()->id())
            ->where('is_active', true)
            ->select('id', 'first_name', 'last_name', 'profile_image', 'profession')
            ->with('society:id,name')
            ->orderBy('first_name')
            ->get()
            ->map(function ($user) {
                return [
                    'id' => $user->id,
                    'name' => $user->first_name . ' ' . $user->last_name,
                    'profile_image' => $user->profile_image,
                    'profession' => $user->profession,
                    'society' => $user->society->name ?? 'Unknown',
                ];
            });

        return Inertia::render('messages/index', [
            'users' => $users,
        ]);
    }
}
