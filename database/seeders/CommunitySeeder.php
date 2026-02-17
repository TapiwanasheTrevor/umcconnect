<?php

namespace Database\Seeders;

use App\Models\Business;
use App\Models\Conference;
use App\Models\Discussion;
use App\Models\DiscussionReply;
use App\Models\Notification;
use App\Models\PrayerRequest;
use App\Models\PrayerSupport;
use App\Models\Testimony;
use App\Models\User;
use Illuminate\Database\Seeder;

class CommunitySeeder extends Seeder
{
    public function run(): void
    {
        $this->seedDiscussions();
        $this->seedPrayerRequests();
        $this->seedTestimonies();
        $this->seedNotifications();
    }

    private function seedDiscussions(): void
    {
        $tendai = User::where('email', 'tendai.moyo@umcconnect.com')->first();
        $rudo = User::where('email', 'rudo.chikwanha@umcconnect.com')->first();
        $tapiwa = User::where('email', 'tapiwa.mlambo@umcconnect.com')->first();
        $nyasha = User::where('email', 'nyasha.gumbo@umcconnect.com')->first();
        $grace = User::where('email', 'grace.nhiwatiwa@umcconnect.com')->first();
        $tatenda = User::where('email', 'tatenda.ncube@umcconnect.com')->first();
        $blessing = User::where('email', 'blessing.dube@umcconnect.com')->first();
        $simba = User::where('email', 'simba.chirinda@umcconnect.com')->first();
        $rumbidzai = User::where('email', 'rumbidzai.sibanda@umcconnect.com')->first();
        $chiedza = User::where('email', 'chiedza.mutasa@umcconnect.com')->first();

        $zec = Conference::where('code', 'ZEC')->first();
        $zwc = Conference::where('code', 'ZWC')->first();

        // Discussion 1 - Popular thread with replies
        $d1 = Discussion::create([
            'user_id' => $tendai->id,
            'title' => 'How can UMC Connect help grow our church businesses?',
            'content' => "Brothers and sisters, I've been thinking about how we can leverage this platform to truly support each other's businesses. In the secular world, people use LinkedIn and other platforms to network. But as Christians, our approach should be different — rooted in trust, integrity, and mutual upliftment.\n\nHere are some ideas I'd like us to discuss:\n\n1. **Preferential patronage** — Should we commit to supporting UMC businesses first before going elsewhere?\n2. **Mentorship** — Can established business owners mentor younger entrepreneurs?\n3. **Group purchasing** — Could churches buy in bulk from UMC suppliers for better prices?\n4. **Skills exchange** — Can we offer our professional skills to each other at discounted rates?\n\nWhat are your thoughts? How has your experience been so far on the platform?",
            'category' => 'Business',
            'visibility' => 'public',
            'views_count' => 47,
            'is_pinned' => true,
            'is_locked' => false,
        ]);

        DiscussionReply::create([
            'discussion_id' => $d1->id,
            'user_id' => $tapiwa->id,
            'content' => "Great points, Tendai! As an accountant, I can say that the mentorship idea is crucial. Many of our church members have amazing business ideas but lack the financial literacy to make them sustainable. I'm willing to offer free 30-minute consultations to any UMC member starting a business. Let's make this practical, not just theoretical.",
        ]);

        DiscussionReply::create([
            'discussion_id' => $d1->id,
            'user_id' => $chiedza->id,
            'content' => "I love the group purchasing idea! For my fashion business, I could offer special rates for church groups ordering uniforms or choir robes together. It would lower costs for everyone and give me steady orders. Win-win! Maybe we could have a dedicated section on UMC Connect for group deals?",
        ]);

        DiscussionReply::create([
            'discussion_id' => $d1->id,
            'user_id' => $blessing->id,
            'content' => "From a real estate perspective, I've already helped two church families find properties through connections on this platform. The trust factor is huge — people feel more comfortable doing business with fellow believers. I think we should also think about business ethics training so we maintain high standards.",
        ]);

        $r4 = DiscussionReply::create([
            'discussion_id' => $d1->id,
            'user_id' => $grace->id,
            'content' => "All excellent ideas. But let me add a word of caution — while supporting each other is biblical, we must ensure quality. Just because someone is a church member doesn't mean their product or service should be accepted if it's substandard. The testimony/review system on this platform is essential for maintaining accountability. Let's support each other AND hold each other to high standards.",
        ]);

        DiscussionReply::create([
            'discussion_id' => $d1->id,
            'user_id' => $tendai->id,
            'parent_reply_id' => $r4->id,
            'content' => "Absolutely, Grace. The faith-based testimony system is exactly for this. No star ratings, but honest feedback about trustworthiness, quality, fairness, and timeliness. This keeps us accountable while being gracious. Well said!",
        ]);

        // Discussion 2
        $d2 = Discussion::create([
            'user_id' => $rudo->id,
            'title' => 'Ideas for engaging youth in church activities',
            'content' => "Fellow teachers and youth leaders, I've noticed that our youth attendance has been declining. Many young people find church activities boring or irrelevant. As someone who works with children daily, I believe we need to rethink our approach.\n\nSome ideas:\n- **Tech-enabled worship** — live streaming, social media engagement during services\n- **Youth-led services** — let them plan and lead worship monthly\n- **Relevant teaching** — address topics like mental health, career guidance, relationships\n- **Sports and arts** — create church leagues and talent shows\n- **Community service projects** — young people want to make a difference\n\nWhat's working at your society? Share your success stories!",
            'category' => 'Youth',
            'visibility' => 'public',
            'views_count' => 35,
            'is_pinned' => false,
            'is_locked' => false,
        ]);

        DiscussionReply::create([
            'discussion_id' => $d2->id,
            'user_id' => $tatenda->id,
            'content' => "At Bulawayo Central, we started a media ministry that's entirely youth-run. The young people handle livestreaming, social media, and creating content. It's given them ownership and purpose. Church attendance among youth has actually increased because they feel needed, not just tolerated. I'd be happy to share our model with other societies.",
        ]);

        DiscussionReply::create([
            'discussion_id' => $d2->id,
            'user_id' => $simba->id,
            'content' => "In rural areas, sports have been a game changer. We started a church soccer league in Dangamvura and it brings in young men who wouldn't otherwise come to church. After the game, we have a short devotion. Simple, but effective. The key is meeting young people where they are, not expecting them to come to us.",
        ]);

        // Discussion 3
        $d3 = Discussion::create([
            'user_id' => $nyasha->id,
            'title' => 'Proposal: Church Health Ministry Guidelines',
            'content' => "As a medical doctor and member of the health committee, I'd like to propose standardized health ministry guidelines for our churches. Too often, health outreaches are ad hoc and inconsistent.\n\nI'm proposing we develop:\n1. First aid kits for every society\n2. Trained first aiders at every service\n3. Quarterly health screening days\n4. Mental health awareness programmes\n5. Partnerships with local clinics and hospitals\n\nI've drafted a document and would love feedback from across both conferences before presenting it to the district leadership. Thoughts?",
            'category' => 'Health',
            'visibility' => 'public',
            'conference_id' => $zec->id,
            'views_count' => 28,
            'is_pinned' => false,
            'is_locked' => false,
        ]);

        DiscussionReply::create([
            'discussion_id' => $d3->id,
            'user_id' => $rumbidzai->id,
            'content' => "Dr. Gumbo, this is exactly what we need! In Bulawayo, we've been doing quarterly health screenings at our society and the turnout has been overwhelming. People who haven't seen a doctor in years come for these events. I fully support standardizing this across all societies. I can help with the nursing and community health aspects of the guidelines.",
        ]);

        // Discussion 4
        Discussion::create([
            'user_id' => $blessing->id,
            'title' => 'Financial literacy workshops for church members',
            'content' => "Many of our church members struggle financially — not because they don't earn enough, but because they lack financial management skills. I've seen families drowning in debt, making poor investment decisions, and falling for pyramid schemes.\n\nI'd like to propose a series of financial literacy workshops covering:\n- Budgeting and saving\n- Understanding debt and credit\n- Property ownership and investment\n- Mobile money management\n- Avoiding scams and pyramid schemes\n- Retirement planning\n\nWould there be interest? I'm thinking monthly sessions, open to all members. We could partner with Tapiwa Mlambo from Mlambo & Associates for the accounting aspects.",
            'category' => 'Education',
            'visibility' => 'public',
            'conference_id' => $zwc->id,
            'views_count' => 22,
            'is_pinned' => false,
            'is_locked' => false,
        ]);

        // Discussion 5
        Discussion::create([
            'user_id' => $simba->id,
            'title' => 'Church garden project — feeding our communities',
            'content' => "I want to share an initiative we've started at Dangamvura Methodist Church. We've converted unused land behind the church into a community garden. Church members volunteer on Saturday mornings, and the produce goes to:\n- Families in need within our society\n- The church kitchen for fellowship meals\n- Sale at church events (income for the church)\n\nWith my agricultural background, I've helped set up drip irrigation and crop rotation. The garden now produces maize, tomatoes, onions, and leafy vegetables year-round.\n\nAny other societies interested in starting something similar? I'm happy to help with planning and setup.",
            'category' => 'Community',
            'visibility' => 'public',
            'views_count' => 19,
            'is_pinned' => false,
            'is_locked' => false,
        ]);

        $this->command->info('5 demo discussions created with replies');
    }

    private function seedPrayerRequests(): void
    {
        $rudo = User::where('email', 'rudo.chikwanha@umcconnect.com')->first();
        $nyasha = User::where('email', 'nyasha.gumbo@umcconnect.com')->first();
        $kudakwashe = User::where('email', 'kudakwashe.mapfumo@umcconnect.com')->first();
        $farai = User::where('email', 'farai.mpofu@umcconnect.com')->first();
        $tsitsi = User::where('email', 'tsitsi.ndlovu@umcconnect.com')->first();
        $simba = User::where('email', 'simba.chirinda@umcconnect.com')->first();
        $tendai = User::where('email', 'tendai.moyo@umcconnect.com')->first();
        $grace = User::where('email', 'grace.nhiwatiwa@umcconnect.com')->first();
        $chiedza = User::where('email', 'chiedza.mutasa@umcconnect.com')->first();
        $rumbidzai = User::where('email', 'rumbidzai.sibanda@umcconnect.com')->first();

        $prayers = [
            [
                'user_id' => $rudo->id,
                'title' => 'Healing for my mother',
                'request' => 'Please pray for my mother, Mbuya Chikwanha, who has been diagnosed with diabetes and is struggling with her health. She is 68 years old and has been a faithful member of our church for over 40 years. We trust God for her healing and strength during this time.',
                'category' => 'Health',
                'is_anonymous' => false,
                'visibility' => 'public',
                'status' => 'active',
            ],
            [
                'user_id' => $farai->id,
                'title' => 'Business breakthrough needed',
                'request' => 'I need prayer for my solar installation business. We have been struggling to get contracts and the competition is fierce. I believe God called me into this work to bring light to our communities. Please pray for divine connections and opportunities.',
                'category' => 'Financial',
                'is_anonymous' => false,
                'visibility' => 'public',
                'status' => 'active',
            ],
            [
                'user_id' => $kudakwashe->id,
                'title' => 'Guidance for a big decision',
                'request' => 'I have an opportunity to expand my catering business to Harare, but it would mean being away from my family and church more often. Please pray for wisdom and clarity as I make this decision. I want to follow God\'s plan, not just chase money.',
                'category' => 'Guidance',
                'is_anonymous' => false,
                'visibility' => 'public',
                'status' => 'active',
            ],
            [
                'user_id' => $tsitsi->id,
                'title' => 'Prayer for our community',
                'request' => 'The Luveve community is facing a cholera scare with recent water supply issues. Please pray for the health authorities to act quickly, for our pharmacy to have sufficient supplies, and for God\'s protection over the families in our area. We are organizing health education sessions at the church.',
                'category' => 'Community',
                'is_anonymous' => false,
                'visibility' => 'public',
                'status' => 'active',
            ],
            [
                'user_id' => $simba->id,
                'title' => 'Pray for the farming season',
                'request' => 'The rains have been inconsistent this season and many smallholder farmers in our area are worried about their crops. As an agricultural engineer, I\'m doing what I can to help, but we ultimately depend on God. Please pray for good rains and a bountiful harvest for our farming communities.',
                'category' => 'Community',
                'is_anonymous' => false,
                'visibility' => 'public',
                'status' => 'active',
            ],
            // An anonymous prayer
            [
                'user_id' => $tendai->id,
                'title' => 'Struggling with anxiety',
                'request' => 'I have been battling anxiety and it\'s affecting my work and relationships. Some days it\'s hard to even get out of bed. I know God is bigger than my fears, but I need my church family to stand with me in prayer. Please pray for peace and healing.',
                'category' => 'Personal',
                'is_anonymous' => true,
                'visibility' => 'public',
                'status' => 'active',
            ],
            // An answered prayer
            [
                'user_id' => $chiedza->id,
                'title' => 'Job for my husband',
                'request' => 'My husband has been unemployed for 8 months and we have been trusting God for a breakthrough. Please pray that God opens doors for him.',
                'category' => 'Financial',
                'is_anonymous' => false,
                'visibility' => 'public',
                'status' => 'answered',
                'answered_testimony' => 'God is faithful! My husband received a job offer last week as a site supervisor at a construction company in Mutare. It came through a connection from a fellow church member who saw his CV on the platform. Thank you all for your prayers. To God be the glory!',
                'answered_at' => now()->subDays(3),
            ],
        ];

        foreach ($prayers as $data) {
            $prayer = PrayerRequest::create($data);

            // Add prayer supports from other members
            if ($prayer->status === 'active') {
                $supporters = User::where('id', '!=', $prayer->user_id)
                    ->where('is_admin', false)
                    ->inRandomOrder()
                    ->take(rand(2, 6))
                    ->get();

                $messages = [
                    'Praying for you, brother/sister. God is faithful!',
                    'Standing with you in prayer. Jeremiah 29:11.',
                    'May the Lord grant you peace and strength. We are with you.',
                    'Lifting you up in prayer. God hears every prayer.',
                    'Be strong and courageous. The Lord your God is with you wherever you go. Joshua 1:9',
                    'Continuing to pray. God\'s timing is perfect.',
                    'You are not alone. The church family is here for you.',
                    'Praying earnestly. Our God is able!',
                ];

                foreach ($supporters as $supporter) {
                    PrayerSupport::create([
                        'prayer_request_id' => $prayer->id,
                        'user_id' => $supporter->id,
                        'message' => $messages[array_rand($messages)],
                    ]);
                }
            }
        }

        $this->command->info('7 demo prayer requests created with supports');
    }

    private function seedTestimonies(): void
    {
        $admin = User::where('email', 'admin@umcconnect.com')->first();
        $tendai = User::where('email', 'tendai.moyo@umcconnect.com')->first();
        $rudo = User::where('email', 'rudo.chikwanha@umcconnect.com')->first();
        $nyasha = User::where('email', 'nyasha.gumbo@umcconnect.com')->first();
        $grace = User::where('email', 'grace.nhiwatiwa@umcconnect.com')->first();
        $tatenda = User::where('email', 'tatenda.ncube@umcconnect.com')->first();
        $rumbidzai = User::where('email', 'rumbidzai.sibanda@umcconnect.com')->first();
        $simba = User::where('email', 'simba.chirinda@umcconnect.com')->first();
        $blessing = User::where('email', 'blessing.dube@umcconnect.com')->first();

        $businesses = Business::all()->keyBy('name');

        $testimonies = [
            // Mlambo & Associates
            [
                'business_name' => 'Mlambo & Associates Financial Consulting',
                'user_id' => $tendai->id,
                'title' => 'Excellent financial advice',
                'content' => 'Tapiwa helped me with my tax returns and business registration. Very professional, transparent about fees, and went above and beyond to explain things I didn\'t understand. As a fellow church member, I trusted him from the start and he did not disappoint.',
                'is_trustworthy' => true,
                'is_quality_service' => true,
                'is_fair_pricing' => true,
                'is_timely' => true,
                'would_recommend' => true,
                'is_approved' => true,
            ],
            [
                'business_name' => 'Mlambo & Associates Financial Consulting',
                'user_id' => $simba->id,
                'title' => 'Helped me understand my farm finances',
                'content' => 'As a farmer, I never really kept proper books. Tapiwa set up a simple system for me and taught me how to track expenses and income. Now I can actually see where my money goes. Fair prices and very patient with my many questions.',
                'is_trustworthy' => true,
                'is_quality_service' => true,
                'is_fair_pricing' => true,
                'is_timely' => true,
                'would_recommend' => true,
                'is_approved' => true,
            ],
            // Chiedza Designs
            [
                'business_name' => 'Chiedza Designs',
                'user_id' => $rudo->id,
                'title' => 'Beautiful choir robes for our society',
                'content' => 'Chiedza made 25 choir robes for our Sunday School anniversary. The quality was outstanding — beautiful fabric, perfect stitching, and she delivered on time even with such a large order. The children looked amazing! She truly has a God-given talent.',
                'is_trustworthy' => true,
                'is_quality_service' => true,
                'is_fair_pricing' => true,
                'is_timely' => true,
                'would_recommend' => true,
                'is_approved' => true,
            ],
            [
                'business_name' => 'Chiedza Designs',
                'user_id' => $rumbidzai->id,
                'title' => 'Lovely wedding outfit',
                'content' => 'Chiedza designed my traditional wedding outfit and it was absolutely stunning. She understood exactly what I wanted and added her own creative touches. The pricing was reasonable for the quality. Highly recommend for any special occasion!',
                'is_trustworthy' => true,
                'is_quality_service' => true,
                'is_fair_pricing' => true,
                'is_timely' => false,
                'would_recommend' => true,
                'is_approved' => true,
            ],
            // Taste of Grace Catering
            [
                'business_name' => 'Taste of Grace Catering',
                'user_id' => $nyasha->id,
                'title' => 'Catered our health fair beautifully',
                'content' => 'Kudakwashe catered for our community health fair. The food was delicious, well-presented, and he was very accommodating with dietary requirements. He even donated a portion of the cost as his contribution to the ministry. A true servant leader.',
                'is_trustworthy' => true,
                'is_quality_service' => true,
                'is_fair_pricing' => true,
                'is_timely' => true,
                'would_recommend' => true,
                'is_approved' => true,
            ],
            // Gumbo Family Practice
            [
                'business_name' => 'Gumbo Family Practice',
                'user_id' => $grace->id,
                'title' => 'Compassionate and thorough doctor',
                'content' => 'Dr. Gumbo is not just a good doctor — he is a caring one. He takes time to listen, explains diagnoses clearly, and follows up after visits. As a church member, he also offers reduced rates which really helps. His practice is clean, well-run, and professional.',
                'is_trustworthy' => true,
                'is_quality_service' => true,
                'is_fair_pricing' => true,
                'is_timely' => true,
                'would_recommend' => true,
                'is_approved' => true,
            ],
            // Kingdom Properties
            [
                'business_name' => 'Kingdom Properties',
                'user_id' => $tatenda->id,
                'title' => 'Found us the perfect home',
                'content' => 'Blessing helped my family find a house in Bulawayo within our budget. He was honest about the pros and cons of each property, never pushing us to overspend. The whole process was transparent. He even prayed with us before we signed! That\'s the UMC difference.',
                'is_trustworthy' => true,
                'is_quality_service' => true,
                'is_fair_pricing' => true,
                'is_timely' => true,
                'would_recommend' => true,
                'is_approved' => true,
            ],
            // Ncube Creative Studio
            [
                'business_name' => 'Ncube Creative Studio',
                'user_id' => $blessing->id,
                'title' => 'Great branding work for my business',
                'content' => 'Tatenda designed the logo and marketing materials for Kingdom Properties. He really understood the vision — professional yet faith-inspired. The quality of work is comparable to expensive agencies in Harare but at a fraction of the cost. Very creative and responsive.',
                'is_trustworthy' => true,
                'is_quality_service' => true,
                'is_fair_pricing' => true,
                'is_timely' => true,
                'would_recommend' => true,
                'is_approved' => true,
            ],
            // Healing Hands Pharmacy
            [
                'business_name' => 'Healing Hands Pharmacy',
                'user_id' => $rumbidzai->id,
                'title' => 'Reliable and well-stocked pharmacy',
                'content' => 'Tsitsi runs an excellent pharmacy. She always has the medications I need in stock, and if she doesn\'t, she sources them quickly. She also takes time to explain how to take medications properly and warns about interactions. A true healthcare professional.',
                'is_trustworthy' => true,
                'is_quality_service' => true,
                'is_fair_pricing' => true,
                'is_timely' => true,
                'would_recommend' => true,
                'is_approved' => true,
            ],
            // One pending approval
            [
                'business_name' => 'Nhiwatiwa Legal Services',
                'user_id' => $tendai->id,
                'title' => 'Professional legal advice',
                'content' => 'Grace helped me with a contract dispute and her advice was spot-on. Very professional, knowledgeable, and she kept me informed throughout the process. Resolved the matter without going to court. Fair fees and excellent service.',
                'is_trustworthy' => true,
                'is_quality_service' => true,
                'is_fair_pricing' => true,
                'is_timely' => true,
                'would_recommend' => true,
                'is_approved' => false,
            ],
        ];

        foreach ($testimonies as $data) {
            $business = $businesses->get($data['business_name']);
            if (!$business) {
                continue;
            }

            unset($data['business_name']);
            $data['business_id'] = $business->id;
            $data['approved_by_id'] = $data['is_approved'] ? $admin->id : null;
            $data['approved_at'] = $data['is_approved'] ? now()->subDays(rand(1, 10)) : null;

            Testimony::create($data);
        }

        $this->command->info('10 demo testimonies created (9 approved, 1 pending)');
    }

    private function seedNotifications(): void
    {
        $users = User::where('is_admin', false)->get();

        $notificationTemplates = [
            [
                'type' => 'event_reminder',
                'title' => 'Event Reminder',
                'message' => 'The UMC Business Networking Breakfast is coming up in 7 days. Don\'t forget to register!',
            ],
            [
                'type' => 'testimony_approved',
                'title' => 'Your testimony was approved',
                'message' => 'Your testimony has been reviewed and approved. Thank you for sharing your experience!',
            ],
            [
                'type' => 'prayer_support',
                'title' => 'Someone is praying for you',
                'message' => 'A fellow member has committed to pray for your prayer request. You are not alone!',
            ],
            [
                'type' => 'discussion_reply',
                'title' => 'New reply to your discussion',
                'message' => 'Someone has replied to your discussion thread. Check it out!',
            ],
            [
                'type' => 'welcome',
                'title' => 'Welcome to UMC Connect!',
                'message' => 'Welcome to the UMC Connect platform. Explore businesses, events, and connect with fellow members across Zimbabwe.',
            ],
            [
                'type' => 'devotional_published',
                'title' => 'New devotional available',
                'message' => 'A new daily devotional "Walking in the Light" has been published. Take a moment to read and reflect.',
            ],
        ];

        foreach ($users as $user) {
            // Give each user 2-4 notifications
            $selectedNotifications = collect($notificationTemplates)->random(rand(2, 4));
            foreach ($selectedNotifications as $i => $template) {
                Notification::create([
                    'user_id' => $user->id,
                    'type' => $template['type'],
                    'title' => $template['title'],
                    'message' => $template['message'],
                    'is_read' => $i === 0 ? false : (bool) rand(0, 1),
                    'read_at' => $i === 0 ? null : (rand(0, 1) ? now()->subHours(rand(1, 48)) : null),
                    'created_at' => now()->subHours(rand(1, 72)),
                ]);
            }
        }

        $this->command->info('Demo notifications created for all users');
    }
}
