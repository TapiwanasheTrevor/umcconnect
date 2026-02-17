<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->command->info('🌱 Seeding UMC Connect Database...');

        // Seed in correct order (respecting foreign key constraints)
        $this->call([
            AdminUserSeeder::class,          // Admin user first
            ConferenceSeeder::class,         // Church hierarchy
            DemoUserSeeder::class,           // 14 demo members across societies
            BusinessSeeder::class,           // 10 businesses across Mutare & Bulawayo
            EventSeeder::class,              // 8 events with registrations
            DevotionalSeeder::class,         // 7 daily devotionals
            CommunitySeeder::class,          // Discussions, prayer requests, testimonies, notifications
        ]);

        $this->command->info('✅ Database seeding completed successfully!');
        $this->command->newLine();
        $this->command->info('📧 Login Credentials (all passwords: password):');
        $this->command->info('   Admin:  admin@umcconnect.com');
        $this->command->info('   User:   tendai.moyo@umcconnect.com');
        $this->command->info('   User:   rudo.chikwanha@umcconnect.com');
        $this->command->info('   User:   nyasha.gumbo@umcconnect.com');
        $this->command->info('   ... and 11 more demo users');
        $this->command->newLine();
        $this->command->info('🔗 Access Points:');
        $this->command->info('   Frontend: ' . config('app.url'));
        $this->command->info('   Admin Panel: ' . config('app.url') . '/admin');
        $this->command->info('   API: ' . config('app.url') . '/api');
    }
}
