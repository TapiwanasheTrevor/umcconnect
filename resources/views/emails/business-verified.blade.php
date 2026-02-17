<x-mail::message>
# Your Business Has Been Verified!

Dear {{ $business->user->first_name }},

Great news! Your business **{{ $business->name }}** has been verified on UMC Connect.

Your business listing is now marked as verified, which helps build trust with potential customers in the UMC community. Verified businesses receive:

- A verification badge on your listing
- Higher visibility in search results
- Increased credibility with church members

<x-mail::button :url="config('app.url') . '/marketplace/' . $business->id">
View Your Business
</x-mail::button>

Thank you for being a part of our faith-based marketplace!

Blessings,<br>
{{ config('app.name') }} Team
</x-mail::message>
