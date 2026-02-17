<x-mail::message>
# Your Testimony Has Been Approved

Dear {{ $testimony->user->first_name }},

Thank you for sharing your testimony about **{{ $testimony->business->name }}**!

Your testimony has been reviewed and approved. It is now visible to other church members and will help them make informed decisions about this business.

<x-mail::button :url="config('app.url') . '/marketplace/' . $testimony->business_id">
View Business & Testimony
</x-mail::button>

Your faithfulness in providing honest feedback strengthens our community.

Grace and peace,<br>
{{ config('app.name') }} Team
</x-mail::message>
