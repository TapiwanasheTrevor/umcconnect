<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Http\Resources\EventResource;
use App\Http\Resources\EventRegistrationResource;
use App\Models\Event;
use App\Models\EventRegistration;
use App\Models\EventVendor;
use App\Models\Business;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class EventController extends Controller
{
    /**
     * Get list of events
     */
    public function index(Request $request)
    {
        $query = Event::with(['organizer', 'conference'])->published();

        // Filter upcoming events
        if ($request->has('upcoming') && $request->boolean('upcoming')) {
            $query->upcoming();
        }

        // Search
        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%")
                  ->orWhere('venue', 'like', "%{$search}%");
            });
        }

        // Filter by type (online/physical)
        if ($request->has('is_online')) {
            $query->where('is_online', $request->boolean('is_online'));
        }

        // Filter by conference
        if ($request->has('conference_id')) {
            $query->where('conference_id', $request->conference_id);
        }

        // Filter by district
        if ($request->has('district_id')) {
            $query->where('district_id', $request->district_id);
        }

        // Filter by circuit
        if ($request->has('circuit_id')) {
            $query->where('circuit_id', $request->circuit_id);
        }

        // Filter by society
        if ($request->has('society_id')) {
            $query->where('society_id', $request->society_id);
        }

        // Filter featured
        if ($request->has('is_featured')) {
            $query->where('is_featured', $request->boolean('is_featured'));
        }

        // Filter events accepting vendors
        if ($request->has('allows_vendors')) {
            $query->where('allows_vendors', $request->boolean('allows_vendors'));
        }

        // Sort
        $sortBy = $request->get('sort_by', 'start_date');
        $sortOrder = $request->get('sort_order', 'asc');
        $query->orderBy($sortBy, $sortOrder);

        $perPage = min($request->get('per_page', 20), 100);
        $events = $query->paginate($perPage);

        return response()->json([
            'success' => true,
            'data' => EventResource::collection($events),
            'meta' => [
                'pagination' => [
                    'total' => $events->total(),
                    'count' => $events->count(),
                    'per_page' => $events->perPage(),
                    'current_page' => $events->currentPage(),
                    'total_pages' => $events->lastPage(),
                ],
            ],
        ]);
    }

    /**
     * Get specific event details
     */
    public function show($id)
    {
        $event = Event::with(['organizer', 'conference', 'district', 'circuit', 'society'])
            ->findOrFail($id);

        // Check visibility
        if ($event->status !== 'published' && $event->organizer_id !== auth()->id() && !auth()->user()?->is_admin) {
            return response()->json([
                'success' => false,
                'message' => 'Event not found',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => new EventResource($event),
        ]);
    }

    /**
     * Create new event
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'start_date' => 'required|date|after:now',
            'end_date' => 'required|date|after:start_date',
            'is_online' => 'required|boolean',
            'venue' => 'required_if:is_online,false|nullable|string',
            'address' => 'required_if:is_online,false|nullable|string',
            'city' => 'nullable|string|max:100',
            'location_lat' => 'nullable|numeric|between:-90,90',
            'location_lng' => 'nullable|numeric|between:-180,180',
            'meeting_link' => 'required_if:is_online,true|nullable|url',
            'requires_registration' => 'required|boolean',
            'registration_deadline' => 'nullable|date|before:start_date',
            'max_attendees' => 'nullable|integer|min:1',
            'registration_fee' => 'nullable|numeric|min:0',
            'allows_vendors' => 'required|boolean',
            'vendor_booth_fee' => 'required_if:allows_vendors,true|nullable|numeric|min:0',
            'max_vendor_booths' => 'required_if:allows_vendors,true|nullable|integer|min:1',
            'vendor_application_deadline' => 'nullable|date|before:start_date',
            'conference_id' => 'nullable|exists:conferences,id',
            'district_id' => 'nullable|exists:districts,id',
            'circuit_id' => 'nullable|exists:circuits,id',
            'society_id' => 'nullable|exists:societies,id',
            'visibility' => 'required|in:public,conference,district,circuit,society',
            'status' => 'required|in:draft,published,cancelled',
        ]);

        $validated['organizer_id'] = $request->user()->id;

        $event = Event::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Event created successfully',
            'data' => new EventResource($event->load(['organizer', 'conference'])),
        ], 201);
    }

    /**
     * Update event
     */
    public function update(Request $request, $id)
    {
        $event = Event::findOrFail($id);

        // Check authorization
        if ($event->organizer_id !== $request->user()->id && !$request->user()->is_admin) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized',
            ], 403);
        }

        $validated = $request->validate([
            'title' => 'sometimes|string|max:255',
            'description' => 'sometimes|string',
            'start_date' => 'sometimes|date',
            'end_date' => 'sometimes|date|after:start_date',
            'is_online' => 'sometimes|boolean',
            'venue' => 'nullable|string',
            'address' => 'nullable|string',
            'city' => 'nullable|string|max:100',
            'location_lat' => 'nullable|numeric|between:-90,90',
            'location_lng' => 'nullable|numeric|between:-180,180',
            'meeting_link' => 'nullable|url',
            'requires_registration' => 'sometimes|boolean',
            'registration_deadline' => 'nullable|date',
            'max_attendees' => 'nullable|integer|min:1',
            'registration_fee' => 'nullable|numeric|min:0',
            'allows_vendors' => 'sometimes|boolean',
            'vendor_booth_fee' => 'nullable|numeric|min:0',
            'max_vendor_booths' => 'nullable|integer|min:1',
            'vendor_application_deadline' => 'nullable|date',
            'conference_id' => 'nullable|exists:conferences,id',
            'district_id' => 'nullable|exists:districts,id',
            'circuit_id' => 'nullable|exists:circuits,id',
            'society_id' => 'nullable|exists:societies,id',
            'visibility' => 'sometimes|in:public,conference,district,circuit,society',
            'status' => 'sometimes|in:draft,published,cancelled',
            'is_featured' => 'sometimes|boolean',
        ]);

        $event->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Event updated successfully',
            'data' => new EventResource($event->fresh(['organizer', 'conference'])),
        ]);
    }

    /**
     * Delete event
     */
    public function destroy(Request $request, $id)
    {
        $event = Event::findOrFail($id);

        // Check authorization
        if ($event->organizer_id !== $request->user()->id && !$request->user()->is_admin) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized',
            ], 403);
        }

        // Delete associated images from storage
        if ($event->images) {
            foreach ($event->images as $image) {
                Storage::disk('public')->delete($image);
            }
        }

        $event->delete();

        return response()->json([
            'success' => true,
            'message' => 'Event deleted successfully',
        ]);
    }

    /**
     * Register for an event
     */
    public function register(Request $request, $id)
    {
        $event = Event::findOrFail($id);

        // Check if event requires registration
        if (!$event->requires_registration) {
            return response()->json([
                'success' => false,
                'message' => 'This event does not require registration',
            ], 422);
        }

        // Check if registration deadline has passed
        if ($event->registration_deadline && now()->isAfter($event->registration_deadline)) {
            return response()->json([
                'success' => false,
                'message' => 'Registration deadline has passed',
            ], 422);
        }

        // Check if event is full
        if ($event->max_attendees && $event->registrations()->where('status', 'registered')->count() >= $event->max_attendees) {
            return response()->json([
                'success' => false,
                'message' => 'Event is full',
            ], 422);
        }

        // Check if already registered
        $existingRegistration = EventRegistration::where('event_id', $id)
            ->where('user_id', $request->user()->id)
            ->first();

        if ($existingRegistration) {
            return response()->json([
                'success' => false,
                'message' => 'You are already registered for this event',
            ], 422);
        }

        $validated = $request->validate([
            'payment_method' => 'nullable|string|in:ecocash,onemoney,innbucks,cash,free',
        ]);

        $registration = EventRegistration::create([
            'event_id' => $id,
            'user_id' => $request->user()->id,
            'status' => 'registered',
            'payment_status' => $event->registration_fee > 0 ? 'pending' : 'not_required',
            'payment_method' => $validated['payment_method'] ?? null,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Successfully registered for event',
            'data' => new EventRegistrationResource($registration->load(['event', 'user'])),
        ], 201);
    }

    /**
     * Cancel event registration
     */
    public function cancelRegistration(Request $request, $id)
    {
        $registration = EventRegistration::where('event_id', $id)
            ->where('user_id', $request->user()->id)
            ->firstOrFail();

        $registration->update(['status' => 'cancelled']);

        return response()->json([
            'success' => true,
            'message' => 'Registration cancelled successfully',
        ]);
    }

    /**
     * Get registrations for an event (organizers only)
     */
    public function getRegistrations(Request $request, $id)
    {
        $event = Event::findOrFail($id);

        // Check authorization
        if ($event->organizer_id !== $request->user()->id && !$request->user()->is_admin) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized',
            ], 403);
        }

        $registrations = $event->registrations()
            ->with('user')
            ->latest()
            ->paginate(50);

        return response()->json([
            'success' => true,
            'data' => EventRegistrationResource::collection($registrations),
            'meta' => [
                'pagination' => [
                    'total' => $registrations->total(),
                    'count' => $registrations->count(),
                    'per_page' => $registrations->perPage(),
                    'current_page' => $registrations->currentPage(),
                    'total_pages' => $registrations->lastPage(),
                ],
            ],
        ]);
    }

    /**
     * Apply as vendor for an event
     */
    public function applyAsVendor(Request $request, $id)
    {
        $event = Event::findOrFail($id);

        // Check if event allows vendors
        if (!$event->allows_vendors) {
            return response()->json([
                'success' => false,
                'message' => 'This event does not accept vendor applications',
            ], 422);
        }

        // Check if vendor application deadline has passed
        if ($event->vendor_application_deadline && now()->isAfter($event->vendor_application_deadline)) {
            return response()->json([
                'success' => false,
                'message' => 'Vendor application deadline has passed',
            ], 422);
        }

        // Check if vendor booths are full
        if ($event->max_vendor_booths && $event->vendors()->where('application_status', 'approved')->count() >= $event->max_vendor_booths) {
            return response()->json([
                'success' => false,
                'message' => 'All vendor booths are full',
            ], 422);
        }

        $validated = $request->validate([
            'business_id' => 'required|exists:businesses,id',
            'payment_method' => 'nullable|string|in:ecocash,onemoney,innbucks,cash',
        ]);

        // Check if user owns the business
        $business = Business::findOrFail($validated['business_id']);
        if ($business->user_id !== $request->user()->id) {
            return response()->json([
                'success' => false,
                'message' => 'You can only apply with your own business',
            ], 403);
        }

        // Check if already applied
        $existingApplication = EventVendor::where('event_id', $id)
            ->where('business_id', $validated['business_id'])
            ->first();

        if ($existingApplication) {
            return response()->json([
                'success' => false,
                'message' => 'You have already applied as a vendor for this event',
            ], 422);
        }

        $vendorApplication = EventVendor::create([
            'event_id' => $id,
            'business_id' => $validated['business_id'],
            'application_status' => 'pending',
            'payment_status' => $event->vendor_booth_fee > 0 ? 'pending' : 'not_required',
            'payment_method' => $validated['payment_method'] ?? null,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Vendor application submitted successfully',
            'data' => $vendorApplication,
        ], 201);
    }

    /**
     * Get vendor applications for an event
     */
    public function getVendors(Request $request, $id)
    {
        $event = Event::findOrFail($id);

        $query = $event->vendors()->with('business.user');

        // Filter by application status
        if ($request->has('application_status')) {
            $query->where('application_status', $request->application_status);
        }

        $vendors = $query->latest()->paginate(50);

        return response()->json([
            'success' => true,
            'data' => $vendors,
            'meta' => [
                'pagination' => [
                    'total' => $vendors->total(),
                    'count' => $vendors->count(),
                    'per_page' => $vendors->perPage(),
                    'current_page' => $vendors->currentPage(),
                    'total_pages' => $vendors->lastPage(),
                ],
            ],
        ]);
    }

    /**
     * Update vendor application status (organizers only)
     */
    public function updateVendorStatus(Request $request, $eventId, $vendorId)
    {
        $event = Event::findOrFail($eventId);

        // Check authorization
        if ($event->organizer_id !== $request->user()->id && !$request->user()->is_admin) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized',
            ], 403);
        }

        $validated = $request->validate([
            'application_status' => 'required|in:pending,approved,rejected',
            'booth_number' => 'nullable|string|max:50',
        ]);

        $vendor = EventVendor::where('event_id', $eventId)
            ->where('id', $vendorId)
            ->firstOrFail();

        $vendor->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Vendor application updated successfully',
            'data' => $vendor->fresh('business.user'),
        ]);
    }
}
