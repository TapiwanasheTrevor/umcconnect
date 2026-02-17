<?php

namespace Database\Seeders;

use App\Models\Event;
use App\Models\EventRegistration;
use App\Models\Conference;
use App\Models\District;
use App\Models\Society;
use App\Models\User;
use Illuminate\Database\Seeder;

class EventSeeder extends Seeder
{
    public function run(): void
    {
        $zec = Conference::where('code', 'ZEC')->first();
        $zwc = Conference::where('code', 'ZWC')->first();
        $mutareDistrict = District::where('code', 'MTR')->first();
        $bulawayoDistrict = District::where('code', 'BYO')->first();

        $tendai = User::where('email', 'tendai.moyo@umcconnect.com')->first();
        $rudo = User::where('email', 'rudo.chikwanha@umcconnect.com')->first();
        $nyasha = User::where('email', 'nyasha.gumbo@umcconnect.com')->first();
        $tatenda = User::where('email', 'tatenda.ncube@umcconnect.com')->first();
        $rumbidzai = User::where('email', 'rumbidzai.sibanda@umcconnect.com')->first();
        $grace = User::where('email', 'grace.nhiwatiwa@umcconnect.com')->first();
        $admin = User::where('email', 'admin@umcconnect.com')->first();

        $events = [
            // Upcoming conference-level events
            [
                'organizer_id' => $admin->id,
                'title' => 'Zimbabwe East Annual Conference 2026',
                'description' => "The Zimbabwe East Annual Conference brings together delegates from all districts, circuits, and societies for worship, reports, elections, and strategic planning. This year's theme is \"Walking Together in Faith\" (Amos 3:3). Join us for four days of powerful worship, inspiring speakers, and important decisions that shape our church's future.\n\nHighlights include:\n- Opening worship service with Bishop's address\n- District reports and financial statements\n- Youth rally and children's programme\n- Ordination service\n- Marketplace for UMC businesses",
                'category' => 'Conference',
                'start_date' => now()->addDays(45)->setTime(8, 0),
                'end_date' => now()->addDays(48)->setTime(17, 0),
                'is_online' => false,
                'venue_name' => 'Africa University',
                'venue_address' => 'Old Mutare Road, Mutare',
                'requires_registration' => true,
                'max_attendees' => 500,
                'registration_deadline' => now()->addDays(30),
                'registration_fee' => 25.00,
                'allows_vendors' => true,
                'vendor_application_deadline' => now()->addDays(25),
                'vendor_booth_fee' => 50.00,
                'max_vendor_booths' => 20,
                'conference_id' => $zec->id,
                'visibility' => 'public',
                'status' => 'published',
                'is_featured' => true,
                'banner_image' => 'https://picsum.photos/seed/zec-annual-conference/1200/400',
            ],
            [
                'organizer_id' => $tatenda->id,
                'title' => 'Bulawayo District Youth Revival',
                'description' => "A weekend of spiritual renewal for young people ages 15-35. Come and experience dynamic worship, powerful preaching, and meaningful fellowship with other young Methodists from across the Bulawayo District.\n\nGuest speaker: Rev. Takudzwa Mhaka\nTheme: \"Set Apart for Purpose\" (Jeremiah 1:5)\n\nActivities include:\n- Praise and worship sessions\n- Breakout seminars on faith, relationships, and career\n- Talent showcase\n- Sports and recreation\n- Sunday morning service",
                'category' => 'Youth',
                'start_date' => now()->addDays(14)->setTime(17, 0),
                'end_date' => now()->addDays(16)->setTime(14, 0),
                'is_online' => false,
                'venue_name' => 'Bulawayo Central Methodist Church Hall',
                'venue_address' => 'Fort Street, Bulawayo',
                'requires_registration' => true,
                'max_attendees' => 200,
                'registration_deadline' => now()->addDays(10),
                'registration_fee' => 10.00,
                'allows_vendors' => false,
                'conference_id' => $zwc->id,
                'district_id' => $bulawayoDistrict->id,
                'visibility' => 'public',
                'status' => 'published',
                'is_featured' => true,
                'banner_image' => 'https://picsum.photos/seed/byo-youth-revival/1200/400',
            ],
            [
                'organizer_id' => $rudo->id,
                'title' => 'Sunday School Teachers Training Workshop',
                'description' => "Equipping our Sunday School teachers with modern teaching methods, age-appropriate curriculum design, and spiritual formation techniques. This one-day workshop is essential for all current and aspiring Sunday School teachers.\n\nTopics covered:\n- Child psychology and faith development\n- Creative lesson planning\n- Using technology in Sunday School\n- Managing diverse age groups\n- Safeguarding and child protection\n\nCertificates will be awarded to all participants.",
                'category' => 'Workshop',
                'start_date' => now()->addDays(21)->setTime(8, 30),
                'end_date' => now()->addDays(21)->setTime(16, 0),
                'is_online' => false,
                'venue_name' => 'Mutare Central Methodist Church',
                'venue_address' => 'Main Street, Mutare',
                'requires_registration' => true,
                'max_attendees' => 60,
                'registration_deadline' => now()->addDays(18),
                'registration_fee' => 5.00,
                'allows_vendors' => false,
                'conference_id' => $zec->id,
                'district_id' => $mutareDistrict->id,
                'visibility' => 'public',
                'status' => 'published',
                'is_featured' => false,
                'banner_image' => 'https://picsum.photos/seed/sunday-school-workshop/1200/400',
            ],
            [
                'organizer_id' => $nyasha->id,
                'title' => 'Community Health Fair & Free Screenings',
                'description' => "The UMC Health Ministry invites the community to a free health fair offering blood pressure checks, diabetes screening, HIV testing, dental checks, and health education. This is our way of serving the community with the love of Christ.\n\nServices available:\n- Blood pressure and blood sugar screening\n- BMI assessment and nutrition counseling\n- Eye tests\n- Mental health awareness talks\n- Children's vaccinations (in partnership with Ministry of Health)\n- Health education materials\n\nAll services are FREE. No registration required — just walk in!",
                'category' => 'Community',
                'start_date' => now()->addDays(10)->setTime(8, 0),
                'end_date' => now()->addDays(10)->setTime(15, 0),
                'is_online' => false,
                'venue_name' => 'Dangamvura Methodist Church Grounds',
                'venue_address' => 'Aerodrome Road, Dangamvura, Mutare',
                'requires_registration' => false,
                'max_attendees' => null,
                'allows_vendors' => false,
                'conference_id' => $zec->id,
                'district_id' => $mutareDistrict->id,
                'visibility' => 'public',
                'status' => 'published',
                'is_featured' => true,
                'banner_image' => 'https://picsum.photos/seed/health-fair-mutare/1200/400',
            ],
            [
                'organizer_id' => $rumbidzai->id,
                'title' => 'Women of Purpose Conference',
                'description' => "An empowering conference for women of all ages, celebrating the strength, grace, and purpose God has placed in every woman. Join us for a day of worship, testimonies, and practical sessions on faith, family, finances, and entrepreneurship.\n\nKeynote speaker: Rev. Dr. Mutsawashe Gezi\nTheme: \"Fearfully and Wonderfully Made\" (Psalm 139:14)\n\nSessions include:\n- Morning worship and praise\n- Keynote address\n- Panel: Balancing faith, family, and career\n- Financial literacy workshop\n- Networking lunch\n- Closing prayer and commissioning",
                'category' => 'Fellowship',
                'start_date' => now()->addDays(30)->setTime(8, 0),
                'end_date' => now()->addDays(30)->setTime(17, 0),
                'is_online' => false,
                'venue_name' => 'Rainbow Hotel Conference Centre',
                'venue_address' => 'Josiah Tongogara Street, Bulawayo',
                'requires_registration' => true,
                'max_attendees' => 150,
                'registration_deadline' => now()->addDays(25),
                'registration_fee' => 15.00,
                'allows_vendors' => true,
                'vendor_application_deadline' => now()->addDays(20),
                'vendor_booth_fee' => 30.00,
                'max_vendor_booths' => 10,
                'conference_id' => $zwc->id,
                'district_id' => $bulawayoDistrict->id,
                'visibility' => 'public',
                'status' => 'published',
                'is_featured' => true,
                'banner_image' => 'https://picsum.photos/seed/women-of-purpose/1200/400',
            ],
            [
                'organizer_id' => $tendai->id,
                'title' => 'UMC Business Networking Breakfast',
                'description' => "Connect with fellow UMC entrepreneurs and professionals over breakfast. This monthly networking event provides a platform for business owners to share ideas, form partnerships, and support each other's ventures.\n\nAgenda:\n- 07:00 - Arrival and breakfast\n- 07:30 - Opening devotion\n- 07:45 - Featured business spotlight (3 businesses, 5 min each)\n- 08:15 - Open networking\n- 09:00 - Close\n\nBring your business cards and an open mind!",
                'category' => 'Networking',
                'start_date' => now()->addDays(7)->setTime(7, 0),
                'end_date' => now()->addDays(7)->setTime(9, 0),
                'is_online' => false,
                'venue_name' => 'Holiday Inn Mutare',
                'venue_address' => 'Aerodrome Road, Mutare',
                'requires_registration' => true,
                'max_attendees' => 40,
                'registration_deadline' => now()->addDays(5),
                'registration_fee' => 8.00,
                'allows_vendors' => false,
                'conference_id' => $zec->id,
                'district_id' => $mutareDistrict->id,
                'visibility' => 'public',
                'status' => 'published',
                'is_featured' => false,
                'banner_image' => 'https://picsum.photos/seed/networking-breakfast/1200/400',
            ],
            [
                'organizer_id' => $grace->id,
                'title' => 'Online Bible Study: Book of Romans',
                'description' => "Join our weekly online Bible study as we journey through the Book of Romans. Each session covers one chapter with verse-by-verse exposition, group discussion, and practical application.\n\nThis week: Romans Chapter 8 — \"Life in the Spirit\"\n\nZoom link will be shared with registered participants.\n\nOpen to all members across both conferences.",
                'category' => 'Bible Study',
                'start_date' => now()->addDays(3)->setTime(19, 0),
                'end_date' => now()->addDays(3)->setTime(20, 30),
                'is_online' => true,
                'meeting_link' => 'https://zoom.us/j/example',
                'requires_registration' => true,
                'max_attendees' => 100,
                'registration_deadline' => now()->addDays(2),
                'registration_fee' => 0.00,
                'allows_vendors' => false,
                'visibility' => 'public',
                'status' => 'published',
                'is_featured' => false,
                'banner_image' => 'https://picsum.photos/seed/bible-study-romans/1200/400',
            ],
            // A past event for variety
            [
                'organizer_id' => $admin->id,
                'title' => 'Christmas Cantata & Carol Service',
                'description' => "A beautiful evening of carols, choral music, and the Christmas message. Choirs from across the district come together to celebrate the birth of our Saviour through music and worship. Donations collected go to the UMC Children's Home.",
                'category' => 'Worship',
                'start_date' => now()->subDays(55)->setTime(18, 0),
                'end_date' => now()->subDays(55)->setTime(21, 0),
                'is_online' => false,
                'venue_name' => 'Mutare Central Methodist Church',
                'venue_address' => 'Main Street, Mutare',
                'requires_registration' => false,
                'allows_vendors' => false,
                'conference_id' => $zec->id,
                'district_id' => $mutareDistrict->id,
                'visibility' => 'public',
                'status' => 'published',
                'is_featured' => false,
                'banner_image' => 'https://picsum.photos/seed/christmas-cantata/1200/400',
            ],
        ];

        foreach ($events as $data) {
            Event::create($data);
        }

        // Add some registrations to upcoming events
        $allUsers = User::where('is_admin', false)->get();
        $upcomingEvents = Event::where('requires_registration', true)
            ->where('start_date', '>', now())
            ->get();

        foreach ($upcomingEvents as $event) {
            $registrants = $allUsers->random(min(rand(3, 8), $allUsers->count()));
            foreach ($registrants as $user) {
                EventRegistration::create([
                    'event_id' => $event->id,
                    'user_id' => $user->id,
                    'status' => 'registered',
                    'payment_status' => $event->registration_fee > 0
                        ? collect(['paid', 'paid', 'pending'])->random()
                        : 'paid',
                    'payment_method' => collect(['ecocash', 'onemoney', 'cash', 'innbucks'])->random(),
                ]);
            }
        }

        $this->command->info('8 demo events created with registrations');
    }
}
