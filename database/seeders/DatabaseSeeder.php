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
            AdminUserSeeder::class,          // Create admin user first
            ConferenceSeeder::class,         // Church hierarchy
            // We'll add more seeders here as we create them
        ]);

        $this->command->info('✅ Database seeding completed successfully!');
        $this->command->newLine();
        $this->command->info('📧 Admin Login:');
        $this->command->info('   Email: admin@umcconnect.com');
        $this->command->info('   Password: password');
        $this->command->newLine();
        $this->command->info('🔗 Access Points:');
        $this->command->info('   Frontend: ' . config('app.url'));
        $this->command->info('   Admin Panel: ' . config('app.url') . '/admin');
        $this->command->info('   API: ' . config('app.url') . '/api');
    }
}
