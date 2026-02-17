<?php

namespace App\Http\Controllers;

use App\Models\Business;
use App\Models\Event;
use App\Models\EventRegistration;
use App\Models\Notification;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class DashboardController extends Controller
{
    /**
     * Display the dashboard with user stats
     */
    public function index(Request $request)
    {
        $user = $request->user();

        // Calculate profile views (from a hypothetical profile_views table or tracking)
        // For now, we'll use a placeholder - this can be implemented when you add profile view tracking
        $profileViews = 0;
        $profileViewsChange = '+0%';

        // Count connections (users from the same circuit or society)
        $connections = User::where('id', '!=', $user->id)
            ->where(function ($query) use ($user) {
                $query->where('circuit_id', $user->circuit_id)
                    ->orWhere('society_id', $user->society_id);
            })
            ->where('is_active', true)
            ->count();

        // Count new connections (last 7 days)
        $connectionsNew = User::where('id', '!=', $user->id)
            ->where(function ($query) use ($user) {
                $query->where('circuit_id', $user->circuit_id)
                    ->orWhere('society_id', $user->society_id);
            })
            ->where('is_active', true)
            ->where('created_at', '>=', now()->subDays(7))
            ->count();

        // Count events attended (past events the user registered for)
        $eventsAttended = EventRegistration::where('user_id', $user->id)
            ->whereHas('event', function ($query) {
                $query->where('event_date', '<', now());
            })
            ->count();

        // Count upcoming events (future events the user registered for)
        $eventsUpcoming = EventRegistration::where('user_id', $user->id)
            ->whereHas('event', function ($query) {
                $query->where('event_date', '>=', now());
            })
            ->count();

        // Count total messages (for now, placeholder - will be implemented with Firestore)
        $messages = 0;
        $messagesUnread = 0;

        // Count unread notifications
        $messagesUnread = Notification::where('user_id', $user->id)
            ->whereNull('read_at')
            ->count();

        $stats = [
            'profile_views' => $profileViews,
            'profile_views_change' => $profileViewsChange,
            'connections' => $connections,
            'connections_new' => $connectionsNew,
            'events_attended' => $eventsAttended,
            'events_upcoming' => $eventsUpcoming,
            'messages' => $messages,
            'messages_unread' => $messagesUnread,
        ];

        return Inertia::render('dashboard', [
            'stats' => $stats,
        ]);
    }
}
