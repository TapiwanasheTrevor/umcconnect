<?php

namespace App\Http\Controllers;

use App\Models\Event;
use App\Models\EventRegistration;
use Illuminate\Http\Request;
use Inertia\Inertia;

class EventController extends Controller
{
    /**
     * Display events listing
     */
    public function index(Request $request)
    {
        $events = Event::with(['organizer', 'registrations'])
            ->when($request->category, function ($query) use ($request) {
                $query->where('category', $request->category);
            })
            ->where('start_date', '>=', now())
            ->orderBy('start_date', 'asc')
            ->get()
            ->map(function ($event) {
                return [
                    'id' => $event->id,
                    'title' => $event->title,
                    'description' => $event->description,
                    'category' => $event->category,
                    'start_date' => $event->start_date,
                    'end_date' => $event->end_date,
                    'venue_name' => $event->venue_name,
                    'is_online' => $event->is_online,
                    'requires_registration' => $event->requires_registration,
                    'max_attendees' => $event->max_attendees,
                    'registrations_count' => $event->registrations()->count(),
                    'banner_image' => $event->banner_image,
                ];
            });

        return Inertia::render('events', [
            'events' => $events,
        ]);
    }

    /**
     * Show event detail
     */
    public function show(Event $event)
    {
        $event->load(['organizer.society', 'registrations.user']);

        $isRegistered = auth()->check() && EventRegistration::where('event_id', $event->id)
            ->where('user_id', auth()->id())
            ->exists();

        return Inertia::render('events/show', [
            'event' => [
                'id' => $event->id,
                'title' => $event->title,
                'description' => $event->description,
                'category' => $event->category,
                'start_date' => $event->start_date,
                'end_date' => $event->end_date,
                'venue_name' => $event->venue_name,
                'venue_address' => $event->venue_address,
                'is_online' => $event->is_online,
                'online_link' => $event->online_link,
                'requires_registration' => $event->requires_registration,
                'registration_deadline' => $event->registration_deadline,
                'max_attendees' => $event->max_attendees,
                'registration_fee' => $event->registration_fee,
                'image_url' => $event->banner_image,
                'organizer' => [
                    'id' => $event->organizer->id,
                    'name' => $event->organizer->first_name . ' ' . $event->organizer->last_name,
                    'society' => $event->organizer->society->name ?? 'Unknown',
                ],
                'registrations_count' => $event->registrations()->count(),
                'is_registered' => $isRegistered,
                'is_full' => $event->max_attendees && $event->registrations()->count() >= $event->max_attendees,
            ],
        ]);
    }

    /**
     * Show create event form
     */
    public function create()
    {
        $categories = [
            'Church Service',
            'Bible Study',
            'Prayer Meeting',
            'Youth Event',
            'Business Workshop',
            'Networking',
            'Community Service',
            'Conference',
            'Social Event',
            'Other',
        ];

        return Inertia::render('events/create', [
            'categories' => $categories,
        ]);
    }

    /**
     * Store new event
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'category' => 'required|string|max:100',
            'start_date' => 'required|date|after:now',
            'end_date' => 'required|date|after_or_equal:start_date',
            'venue_name' => 'required_if:is_online,false|nullable|string|max:255',
            'venue_address' => 'nullable|string',
            'is_online' => 'required|boolean',
            'online_link' => 'required_if:is_online,true|nullable|url',
            'requires_registration' => 'required|boolean',
            'registration_deadline' => 'nullable|date|before:start_date',
            'max_attendees' => 'nullable|integer|min:1',
            'registration_fee' => 'nullable|numeric|min:0',
        ]);

        $event = Event::create([
            'user_id' => auth()->id(),
            ...$validated,
        ]);

        return redirect()->route('events.show', $event)
            ->with('success', 'Event created successfully!');
    }

    /**
     * Register for event
     */
    public function register(Request $request, Event $event)
    {
        // Check if already registered
        if (EventRegistration::where('event_id', $event->id)
            ->where('user_id', auth()->id())
            ->exists()) {
            return back()->with('error', 'You are already registered for this event.');
        }

        // Check if event is full
        if ($event->max_attendees && $event->registrations()->count() >= $event->max_attendees) {
            return back()->with('error', 'Sorry, this event is full.');
        }

        // Check if registration deadline has passed
        if ($event->registration_deadline && now()->greaterThan($event->registration_deadline)) {
            return back()->with('error', 'Registration deadline has passed.');
        }

        EventRegistration::create([
            'event_id' => $event->id,
            'user_id' => auth()->id(),
            'status' => 'confirmed',
        ]);

        return back()->with('success', 'You have been registered for this event!');
    }
}
