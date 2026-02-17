<x-mail::message>
# Welcome to UMC Connect!

Dear {{ $user->first_name }},

We're delighted to have you join the UMC Connect community! Our platform connects United Methodist Church members across conferences, districts, circuits, and societies.

## What You Can Do

- **Connect** with fellow church members in your area
- **Discover** faith-based businesses in the marketplace
- **Participate** in community discussions and prayer requests
- **Attend** church events and conferences
- **Share** your professional skills and services

<x-mail::button :url="config('app.url') . '/dashboard'">
Get Started
</x-mail::button>

If you have any questions or need assistance, feel free to reach out to our support team.

May God bless you,<br>
{{ config('app.name') }} Team
</x-mail::message>
