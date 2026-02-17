<x-mail::message>
# Event Registration Confirmed

Dear {{ $registration->user->first_name }},

Your registration for **{{ $registration->event->title }}** has been confirmed!

## Event Details

**Date:** {{ $registration->event->start_date->format('l, F j, Y') }}<br>
**Time:** {{ $registration->event->start_date->format('g:i A') }}<br>
@if($registration->event->is_online)
**Location:** Online Event<br>
**Meeting Link:** Will be sent closer to the event date
@else
**Venue:** {{ $registration->event->venue }}<br>
**Address:** {{ $registration->event->address }}
@endif

@if($registration->event->registration_fee > 0)
**Registration Fee:** ${{ number_format($registration->event->registration_fee, 2) }}<br>
**Payment Status:** {{ ucfirst($registration->payment_status) }}
@endif

<x-mail::button :url="config('app.url') . '/events/' . $registration->event_id">
View Event Details
</x-mail::button>

We look forward to seeing you there!

In Christ's love,<br>
{{ config('app.name') }} Team
</x-mail::message>
