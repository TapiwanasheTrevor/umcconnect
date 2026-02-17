<?php

namespace Database\Seeders;

use App\Models\Devotional;
use App\Models\User;
use Illuminate\Database\Seeder;

class DevotionalSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::where('email', 'admin@umcconnect.com')->first();
        $tendai = User::where('email', 'tendai.moyo@umcconnect.com')->first();
        $rudo = User::where('email', 'rudo.chikwanha@umcconnect.com')->first();
        $grace = User::where('email', 'grace.nhiwatiwa@umcconnect.com')->first();
        $rumbidzai = User::where('email', 'rumbidzai.sibanda@umcconnect.com')->first();

        $devotionals = [
            [
                'author_id' => $admin->id,
                'title' => 'Walking in the Light',
                'date' => now()->toDateString(),
                'scripture_reference' => '1 John 1:7',
                'scripture_text' => 'But if we walk in the light, as he is in the light, we have fellowship with one another, and the blood of Jesus, his Son, purifies us from all sin.',
                'reflection' => "Walking in the light is not about being perfect — it is about being honest, transparent, and open before God and one another. In our Zimbabwean churches, we often carry burdens silently, afraid to show vulnerability. Yet John reminds us that it is precisely in the light — in truth and openness — that true fellowship happens.\n\nWhen we walk in the light, we allow God's grace to work in us and through us. We find that our brothers and sisters in the church are not judges, but fellow travelers on the same journey of faith. The Shona proverb says, \"Chara chimwe hachitswanyi inda\" — one finger cannot crush a louse. We need each other, and we can only truly support each other when we walk honestly together.\n\nToday, let us commit to transparency in our walk with God. Let us bring our struggles, our joys, and our questions into the light of fellowship.",
                'prayer' => 'Lord Jesus, give us the courage to walk in Your light today. Help us to be honest with ourselves, with You, and with our church family. May our fellowship be genuine, rooted in truth and love. Remove the masks we wear and replace them with the freedom of Your grace. In Your holy name we pray. Amen.',
                'theme' => 'Fellowship',
                'tags' => ['light', 'fellowship', 'honesty', 'community'],
                'status' => 'published',
                'published_at' => now(),
                'image' => 'https://picsum.photos/seed/walking-in-the-light/800/400',
            ],
            [
                'author_id' => $tendai->id,
                'title' => 'Strength in Weakness',
                'date' => now()->subDays(1)->toDateString(),
                'scripture_reference' => '2 Corinthians 12:9-10',
                'scripture_text' => 'But he said to me, "My grace is sufficient for you, for my power is made perfect in weakness." Therefore I will boast all the more gladly about my weaknesses, so that Christ\'s power may rest on me.',
                'reflection' => "In our culture, we are taught to be strong — to never show weakness, to always have it together. But Paul gives us a radical counter-cultural message: God's power shows up most clearly when we are weak.\n\nThink about the challenges facing our communities — economic hardship, unemployment, family pressures. Many of us carry these burdens and put on a brave face every Sunday. But God is not looking for our strength; He is looking for our surrender.\n\nWhen we acknowledge our weakness, we create space for God's power. The farmer who plants a seed must first break the ground. The potter must first soften the clay. God works best with yielded hearts.\n\nWhatever challenge you face today — financial, relational, spiritual — bring it honestly before God. His grace is truly sufficient.",
                'prayer' => 'Father, we confess that we often try to do things in our own strength. Forgive us. Today we bring our weaknesses to You — our fears, our failures, our inadequacies. Fill us with Your sufficient grace and let Your power be made perfect in us. We trust You, Lord. Amen.',
                'theme' => 'Grace',
                'tags' => ['weakness', 'grace', 'strength', 'surrender'],
                'status' => 'published',
                'published_at' => now()->subDays(1),
                'image' => 'https://picsum.photos/seed/strength-in-weakness/800/400',
            ],
            [
                'author_id' => $rudo->id,
                'title' => 'Teaching the Next Generation',
                'date' => now()->subDays(2)->toDateString(),
                'scripture_reference' => 'Deuteronomy 6:6-7',
                'scripture_text' => 'These commandments that I give you today are to be on your hearts. Impress them on your children. Talk about them when you sit at home and when you walk along the road, when you lie down and when you get up.',
                'reflection' => "Moses understood something that we must rediscover: faith is not just taught in Sunday School — it is lived and shared in everyday moments. In our homes, at the dinner table, on the way to school, during family devotions — these are the classrooms of faith.\n\nIn the Methodist tradition, we value the nurture of children and young people. John Wesley himself was shaped by the faithful teaching of his mother, Susanna. She taught each of her children individually, prayed with them, and grounded them in Scripture.\n\nAs parents, grandparents, Sunday School teachers, and mentors, we carry this sacred responsibility. Our children are watching us — not just listening to our words, but observing our lives. Let us be intentional about passing on a living faith — one that they see practiced in our homes, our businesses, and our relationships.\n\nThe future of the United Methodist Church in Zimbabwe depends on how well we disciple the next generation today.",
                'prayer' => 'Gracious God, thank You for the children and young people in our church. Give us wisdom and patience to teach them Your ways — not just with words, but with our lives. Help us to create homes and churches where faith is lived authentically. May the next generation know You, love You, and serve You with all their hearts. Amen.',
                'theme' => 'Discipleship',
                'tags' => ['children', 'teaching', 'family', 'discipleship', 'next generation'],
                'status' => 'published',
                'published_at' => now()->subDays(2),
                'image' => 'https://picsum.photos/seed/teaching-next-generation/800/400',
            ],
            [
                'author_id' => $grace->id,
                'title' => 'Justice and Mercy',
                'date' => now()->subDays(3)->toDateString(),
                'scripture_reference' => 'Micah 6:8',
                'scripture_text' => 'He has shown you, O mortal, what is good. And what does the LORD require of you? To act justly and to love mercy and to walk humbly with your God.',
                'reflection' => "Micah's words cut through the complexity of religion and get to the heart of what God truly requires. Not elaborate rituals or impressive offerings, but three simple things: justice, mercy, and humility.\n\nIn our communities, justice means standing up for the vulnerable — the widow, the orphan, the worker who has not been paid. Mercy means extending grace to those who have wronged us, just as Christ has extended grace to us. Humility means recognizing that we are all sinners saved by grace, no better than anyone else.\n\nAs United Methodists, we have a rich tradition of social holiness — the belief that our faith must be lived out in service to others. John Wesley said, \"The world is my parish.\" Our faith cannot be confined to the four walls of the church building.\n\nHow will you act justly today? Where will you show mercy? Let us walk humbly with our God, knowing that He walks with us.",
                'prayer' => 'Lord of justice and mercy, open our eyes to see the needs around us. Give us courage to act justly, even when it is costly. Soften our hearts to love mercy, even toward those who have hurt us. And keep us humble, always aware of Your grace in our lives. Use us as instruments of Your kingdom in Zimbabwe and beyond. Amen.',
                'theme' => 'Social Justice',
                'tags' => ['justice', 'mercy', 'humility', 'social holiness'],
                'status' => 'published',
                'published_at' => now()->subDays(3),
                'image' => 'https://picsum.photos/seed/justice-and-mercy/800/400',
            ],
            [
                'author_id' => $rumbidzai->id,
                'title' => 'The God Who Heals',
                'date' => now()->subDays(4)->toDateString(),
                'scripture_reference' => 'Psalm 103:2-3',
                'scripture_text' => 'Praise the LORD, my soul, and forget not all his benefits — who forgives all your sins and heals all your diseases.',
                'reflection' => "David reminds us to remember God's benefits — and chief among them is healing. In our healthcare work, we see sickness and suffering every day. But we also see God's healing hand at work — through medicine, through prayer, through the care of loving communities.\n\nHealing in the Bible is holistic. It encompasses the body, mind, and spirit. Jesus healed physical ailments, but He also restored dignity, relationships, and purpose. When He healed the woman with the issue of blood, He didn't just stop her bleeding — He called her \"daughter\" and restored her to community.\n\nIn our churches, we must embrace a holistic view of health. Our health ministries, prayer groups, and hospital visitation teams all participate in God's healing work. And sometimes, healing comes not as the removal of sickness, but as the gift of peace, strength, and hope in the midst of it.\n\nWhatever health challenge you or your loved ones face today, remember: our God is the God who heals. Bring your needs to Him.",
                'prayer' => 'Healing God, we praise You for Your faithfulness. We bring before You all who are sick in body, mind, or spirit. Touch them with Your healing hand. Give wisdom to doctors and nurses, comfort to caregivers, and hope to those who are suffering. Remind us that You are Jehovah Rapha — the God who heals. In Jesus\' name. Amen.',
                'theme' => 'Healing',
                'tags' => ['healing', 'health', 'praise', 'hope'],
                'status' => 'published',
                'published_at' => now()->subDays(4),
                'image' => 'https://picsum.photos/seed/the-god-who-heals/800/400',
            ],
            [
                'author_id' => $tendai->id,
                'title' => 'Faithful Stewardship',
                'date' => now()->subDays(5)->toDateString(),
                'scripture_reference' => 'Matthew 25:21',
                'scripture_text' => 'His master replied, "Well done, good and faithful servant! You have been faithful with a few things; I will put you in charge of many things. Come and share your master\'s happiness!"',
                'reflection' => "The parable of the talents teaches us that God entrusts us with resources — time, money, skills, opportunities — and expects us to use them wisely for His kingdom. Stewardship is not just about tithing, though that is important. It is about how we manage everything God has given us.\n\nIn the Zimbabwean context, where resources are often scarce, stewardship takes on special significance. How do we manage what little we have? Do we use our professional skills to serve others? Do we invest in our communities? Do we support our local church and its ministries?\n\nThe servant who was commended was not the one who had the most, but the one who was faithful with what he had. God is not asking us to do what we cannot — He is asking us to be faithful with what we can.\n\nAs UMC Connect brings our businesses and professionals together, let us use this platform as an expression of faithful stewardship — supporting one another, creating opportunities, and building God's kingdom through ethical commerce.",
                'prayer' => 'Lord, everything we have comes from You. Teach us to be faithful stewards of our finances, talents, time, and opportunities. Help us to use our businesses and professions as vehicles for Your kingdom. May we hear those words one day: "Well done, good and faithful servant." Amen.',
                'theme' => 'Stewardship',
                'tags' => ['stewardship', 'faithfulness', 'resources', 'business'],
                'status' => 'published',
                'published_at' => now()->subDays(5),
                'image' => 'https://picsum.photos/seed/faithful-stewardship/800/400',
            ],
            [
                'author_id' => $admin->id,
                'title' => 'The Power of Unity',
                'date' => now()->addDays(1)->toDateString(),
                'scripture_reference' => 'Psalm 133:1',
                'scripture_text' => 'How good and pleasant it is when God\'s people live together in unity!',
                'reflection' => "Unity does not mean uniformity. In the United Methodist Church, we come from different backgrounds, speak different languages, and have different perspectives. Yet we are one body in Christ. The Psalmist declares that this unity is not just good — it is pleasant, delightful, and blessed.\n\nUMC Connect was born out of this vision of unity — connecting members across conferences, districts, circuits, and societies. When a business owner in Bulawayo can connect with a customer in Mutare, when a young professional in Harare can be mentored by an experienced leader in Masvingo — that is the body of Christ functioning as God intended.\n\nLet us guard this unity jealously. Let us choose connection over division, collaboration over competition, and love over indifference.",
                'prayer' => 'Father, we pray for unity in our church. Help us to see beyond our differences and focus on what unites us — our faith in Christ and our commitment to serve. Bless UMC Connect as a tool for building bridges across our church. Amen.',
                'theme' => 'Unity',
                'tags' => ['unity', 'community', 'connection'],
                'status' => 'draft',
                'published_at' => null,
                'image' => 'https://picsum.photos/seed/power-of-unity/800/400',
            ],
        ];

        foreach ($devotionals as $data) {
            Devotional::create($data);
        }

        $this->command->info('7 demo devotionals created (6 published, 1 draft)');
    }
}
