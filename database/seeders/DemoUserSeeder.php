<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Society;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DemoUserSeeder extends Seeder
{
    public function run(): void
    {
        $societies = Society::all()->keyBy('code');
        $password = Hash::make('password');

        $users = [
            // Mutare Central Methodist Church members
            [
                'first_name' => 'Tendai',
                'last_name' => 'Moyo',
                'email' => 'tendai.moyo@umcconnect.com',
                'phone' => '+263771234501',
                'bio' => 'Passionate about community development and youth empowerment. Serving as a local preacher at Mutare Central for 8 years.',
                'society_code' => 'MCMC',
                'profession' => 'Software Engineer',
                'skills' => ['web development', 'mobile apps', 'project management'],
                'interests' => ['youth ministry', 'community outreach', 'worship'],
                'profile_image' => 'https://ui-avatars.com/api/?name=Tendai+Moyo&background=DC2626&color=fff&size=200',
            ],
            [
                'first_name' => 'Rudo',
                'last_name' => 'Chikwanha',
                'email' => 'rudo.chikwanha@umcconnect.com',
                'phone' => '+263771234502',
                'bio' => 'Educator and Sunday School coordinator. Dedicated to nurturing the next generation in faith and knowledge.',
                'society_code' => 'MCMC',
                'profession' => 'Teacher',
                'skills' => ['teaching', 'curriculum development', 'counseling'],
                'interests' => ['children ministry', 'education', 'music'],
                'profile_image' => 'https://ui-avatars.com/api/?name=Rudo+Chikwanha&background=DC2626&color=fff&size=200',
            ],
            [
                'first_name' => 'Tapiwa',
                'last_name' => 'Mlambo',
                'email' => 'tapiwa.mlambo@umcconnect.com',
                'phone' => '+263771234503',
                'bio' => 'Chartered accountant helping small businesses thrive. Church treasurer and finance committee chair.',
                'society_code' => 'MCMC',
                'profession' => 'Accountant',
                'skills' => ['financial planning', 'tax consulting', 'bookkeeping'],
                'interests' => ['stewardship', 'finance ministry', 'mentorship'],
                'profile_image' => 'https://ui-avatars.com/api/?name=Tapiwa+Mlambo&background=DC2626&color=fff&size=200',
            ],
            // Dangamvura Methodist Church members
            [
                'first_name' => 'Nyasha',
                'last_name' => 'Gumbo',
                'email' => 'nyasha.gumbo@umcconnect.com',
                'phone' => '+263771234504',
                'bio' => 'Medical doctor committed to healthcare access in underserved communities. Active in church health ministry.',
                'society_code' => 'DGMC',
                'profession' => 'Medical Doctor',
                'skills' => ['general practice', 'community health', 'first aid training'],
                'interests' => ['health ministry', 'missions', 'prayer'],
                'profile_image' => 'https://ui-avatars.com/api/?name=Nyasha+Gumbo&background=DC2626&color=fff&size=200',
            ],
            [
                'first_name' => 'Chiedza',
                'last_name' => 'Mutasa',
                'email' => 'chiedza.mutasa@umcconnect.com',
                'phone' => '+263771234505',
                'bio' => 'Fashion designer and entrepreneur. Using my talent to serve God through creating choir robes and church uniforms.',
                'society_code' => 'DGMC',
                'profession' => 'Fashion Designer',
                'skills' => ['fashion design', 'tailoring', 'branding'],
                'interests' => ['women fellowship', 'entrepreneurship', 'worship arts'],
                'profile_image' => 'https://ui-avatars.com/api/?name=Chiedza+Mutasa&background=DC2626&color=fff&size=200',
            ],
            [
                'first_name' => 'Simba',
                'last_name' => 'Chirinda',
                'email' => 'simba.chirinda@umcconnect.com',
                'phone' => '+263771234506',
                'bio' => 'Agricultural engineer working with smallholder farmers. Believes in the power of community and faith in transforming livelihoods.',
                'society_code' => 'DGMC',
                'profession' => 'Agricultural Engineer',
                'skills' => ['farming systems', 'irrigation', 'project management'],
                'interests' => ['rural ministry', 'food security', 'environment'],
                'profile_image' => 'https://ui-avatars.com/api/?name=Simba+Chirinda&background=DC2626&color=fff&size=200',
            ],
            // Sakubva Methodist Church members
            [
                'first_name' => 'Grace',
                'last_name' => 'Nhiwatiwa',
                'email' => 'grace.nhiwatiwa@umcconnect.com',
                'phone' => '+263771234507',
                'bio' => 'Lawyer and human rights advocate. Provides pro bono legal assistance to church members and the vulnerable.',
                'society_code' => 'SKMC',
                'profession' => 'Lawyer',
                'skills' => ['legal advice', 'mediation', 'advocacy'],
                'interests' => ['justice ministry', 'human rights', 'leadership'],
                'profile_image' => 'https://ui-avatars.com/api/?name=Grace+Nhiwatiwa&background=DC2626&color=fff&size=200',
            ],
            [
                'first_name' => 'Kudakwashe',
                'last_name' => 'Mapfumo',
                'email' => 'kudakwashe.mapfumo@umcconnect.com',
                'phone' => '+263771234508',
                'bio' => 'Professional chef and caterer. Love to serve at church events and community functions. Founder of Taste of Grace Catering.',
                'society_code' => 'SKMC',
                'profession' => 'Chef',
                'skills' => ['catering', 'baking', 'event planning'],
                'interests' => ['hospitality ministry', 'fellowship', 'cooking classes'],
                'profile_image' => 'https://ui-avatars.com/api/?name=Kudakwashe+Mapfumo&background=DC2626&color=fff&size=200',
            ],
            // Bulawayo Central Methodist Church members
            [
                'first_name' => 'Tatenda',
                'last_name' => 'Ncube',
                'email' => 'tatenda.ncube@umcconnect.com',
                'phone' => '+263771234509',
                'bio' => 'Graphic designer and worship leader. Creating visual content for the church and running the media ministry.',
                'society_code' => 'BCMC',
                'profession' => 'Graphic Designer',
                'skills' => ['graphic design', 'video editing', 'social media'],
                'interests' => ['media ministry', 'worship', 'arts'],
                'profile_image' => 'https://ui-avatars.com/api/?name=Tatenda+Ncube&background=DC2626&color=fff&size=200',
            ],
            [
                'first_name' => 'Rumbidzai',
                'last_name' => 'Sibanda',
                'email' => 'rumbidzai.sibanda@umcconnect.com',
                'phone' => '+263771234510',
                'bio' => 'Nurse and community health worker. Running health awareness campaigns through the church health committee.',
                'society_code' => 'BCMC',
                'profession' => 'Nurse',
                'skills' => ['nursing', 'health education', 'community health'],
                'interests' => ['health ministry', 'women fellowship', 'caregiving'],
                'profile_image' => 'https://ui-avatars.com/api/?name=Rumbidzai+Sibanda&background=DC2626&color=fff&size=200',
            ],
            [
                'first_name' => 'Blessing',
                'last_name' => 'Dube',
                'email' => 'blessing.dube@umcconnect.com',
                'phone' => '+263771234511',
                'bio' => 'Real estate agent and property developer. Helping church members find homes and investment properties.',
                'society_code' => 'BCMC',
                'profession' => 'Real Estate Agent',
                'skills' => ['property valuation', 'sales', 'negotiation'],
                'interests' => ['stewardship', 'men fellowship', 'community development'],
                'profile_image' => 'https://ui-avatars.com/api/?name=Blessing+Dube&background=DC2626&color=fff&size=200',
            ],
            // Luveve Methodist Church members
            [
                'first_name' => 'Farai',
                'last_name' => 'Mpofu',
                'email' => 'farai.mpofu@umcconnect.com',
                'phone' => '+263771234512',
                'bio' => 'Electrician and solar energy installer. Passionate about sustainable energy solutions for churches and communities.',
                'society_code' => 'LVMC',
                'profession' => 'Electrician',
                'skills' => ['electrical wiring', 'solar installation', 'maintenance'],
                'interests' => ['environment', 'youth ministry', 'skills training'],
                'profile_image' => 'https://ui-avatars.com/api/?name=Farai+Mpofu&background=DC2626&color=fff&size=200',
            ],
            [
                'first_name' => 'Tsitsi',
                'last_name' => 'Ndlovu',
                'email' => 'tsitsi.ndlovu@umcconnect.com',
                'phone' => '+263771234513',
                'bio' => 'Pharmacist and wellness advocate. Organizing health screenings and wellness workshops for church members.',
                'society_code' => 'LVMC',
                'profession' => 'Pharmacist',
                'skills' => ['pharmacy', 'health consulting', 'wellness coaching'],
                'interests' => ['health ministry', 'prayer', 'mentorship'],
                'profile_image' => 'https://ui-avatars.com/api/?name=Tsitsi+Ndlovu&background=DC2626&color=fff&size=200',
            ],
            [
                'first_name' => 'Munyaradzi',
                'last_name' => 'Banda',
                'email' => 'munyaradzi.banda@umcconnect.com',
                'phone' => '+263771234514',
                'bio' => 'Transport and logistics entrepreneur. Providing reliable transport services for church events and community programs.',
                'society_code' => 'LVMC',
                'profession' => 'Transport Operator',
                'skills' => ['logistics', 'fleet management', 'business development'],
                'interests' => ['men fellowship', 'community service', 'evangelism'],
                'profile_image' => 'https://ui-avatars.com/api/?name=Munyaradzi+Banda&background=DC2626&color=fff&size=200',
            ],
        ];

        foreach ($users as $userData) {
            $societyCode = $userData['society_code'];
            unset($userData['society_code']);

            $society = $societies->get($societyCode);
            if (!$society) {
                continue;
            }

            $circuit = $society->circuit;
            $district = $circuit->district;
            $conference = $district->conference;

            User::create(array_merge($userData, [
                'password' => $password,
                'is_active' => true,
                'is_admin' => false,
                'email_verified_at' => now(),
                'society_id' => $society->id,
                'circuit_id' => $circuit->id,
                'district_id' => $district->id,
                'conference_id' => $conference->id,
            ]));
        }

        $this->command->info('14 demo users created across all societies (password: password)');
    }
}
