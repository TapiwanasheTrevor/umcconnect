<?php

namespace Database\Seeders;

use App\Models\Conference;
use App\Models\District;
use App\Models\Circuit;
use App\Models\Society;
use Illuminate\Database\Seeder;

class ConferenceSeeder extends Seeder
{
    public function run(): void
    {
        // Create Zimbabwe East Conference
        $zimEast = Conference::create([
            'name' => 'Zimbabwe East Conference',
            'code' => 'ZEC',
            'description' => 'Serving the eastern region of Zimbabwe',
            'contact_email' => 'admin@zimeast.umc.org',
            'contact_phone' => '+263 242 123456',
        ]);

        // Create Districts
        $mutareDistrict = District::create([
            'conference_id' => $zimEast->id,
            'name' => 'Mutare District',
            'code' => 'MTR',
            'description' => 'Serving Mutare and surrounding areas',
        ]);

        $rusapeDistrict = District::create([
            'conference_id' => $zimEast->id,
            'name' => 'Rusape District',
            'code' => 'RSP',
            'description' => 'Serving Rusape and surrounding areas',
        ]);

        // Create Circuits for Mutare District
        $mutareCentralCircuit = Circuit::create([
            'district_id' => $mutareDistrict->id,
            'name' => 'Mutare Central Circuit',
            'code' => 'MTC',
            'description' => 'Central Mutare urban circuit',
        ]);

        $sakubenjaCircuit = Circuit::create([
            'district_id' => $mutareDistrict->id,
            'name' => 'Sakubenja Circuit',
            'code' => 'SKB',
            'description' => 'Sakubenja area circuit',
        ]);

        // Create Societies for Mutare Central Circuit
        Society::create([
            'circuit_id' => $mutareCentralCircuit->id,
            'name' => 'Mutare Central Methodist Church',
            'code' => 'MCMC',
            'address' => 'Corner Herbert Chitepo & 4th Street, Mutare',
            'location_lat' => -18.9707,
            'location_lng' => 32.6706,
        ]);

        Society::create([
            'circuit_id' => $mutareCentralCircuit->id,
            'name' => 'Dangamvura Methodist Church',
            'code' => 'DGMC',
            'address' => 'Dangamvura Township, Mutare',
            'location_lat' => -18.9850,
            'location_lng' => 32.6540,
        ]);

        // Create Societies for Sakubenja Circuit
        Society::create([
            'circuit_id' => $sakubenjaCircuit->id,
            'name' => 'Sakubva Methodist Church',
            'code' => 'SKMC',
            'address' => 'Sakubva Township, Mutare',
            'location_lat' => -18.9900,
            'location_lng' => 32.6800,
        ]);

        // Create Zimbabwe West Conference
        $zimWest = Conference::create([
            'name' => 'Zimbabwe West Conference',
            'code' => 'ZWC',
            'description' => 'Serving the western region of Zimbabwe',
            'contact_email' => 'admin@zimwest.umc.org',
            'contact_phone' => '+263 292 123456',
        ]);

        // Create District for West
        $bulawayoDistrict = District::create([
            'conference_id' => $zimWest->id,
            'name' => 'Bulawayo District',
            'code' => 'BYO',
            'description' => 'Serving Bulawayo and surrounding areas',
        ]);

        // Create Circuit for Bulawayo
        $bulawayoCentralCircuit = Circuit::create([
            'district_id' => $bulawayoDistrict->id,
            'name' => 'Bulawayo Central Circuit',
            'code' => 'BYC',
            'description' => 'Central Bulawayo urban circuit',
        ]);

        // Create Societies for Bulawayo
        Society::create([
            'circuit_id' => $bulawayoCentralCircuit->id,
            'name' => 'Bulawayo Central Methodist Church',
            'code' => 'BCMC',
            'address' => '8th Avenue & Fife Street, Bulawayo',
            'location_lat' => -20.1500,
            'location_lng' => 28.5833,
        ]);

        Society::create([
            'circuit_id' => $bulawayoCentralCircuit->id,
            'name' => 'Luveve Methodist Church',
            'code' => 'LVMC',
            'address' => 'Luveve Township, Bulawayo',
            'location_lat' => -20.1700,
            'location_lng' => 28.5500,
        ]);

        $this->command->info('Church hierarchy seeded successfully!');
    }
}
