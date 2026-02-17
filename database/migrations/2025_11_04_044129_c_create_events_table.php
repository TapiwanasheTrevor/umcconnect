<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('events', function (Blueprint $table) {
            $table->id();
            $table->foreignId('organizer_id')->constrained('users')->onDelete('cascade');

            // Basic Info
            $table->string('title');
            $table->text('description');
            $table->string('category', 100); // conference, workshop, fellowship, etc.

            // Date & Time
            $table->timestamp('start_date');
            $table->timestamp('end_date');
            $table->string('timezone', 50)->default('Africa/Harare');

            // Location
            $table->boolean('is_online')->default(false);
            $table->string('meeting_link')->nullable();
            $table->string('venue_name')->nullable();
            $table->text('venue_address')->nullable();
            $table->decimal('location_lat', 10, 8)->nullable();
            $table->decimal('location_lng', 11, 8)->nullable();

            // Registration
            $table->boolean('requires_registration')->default(true);
            $table->integer('max_attendees')->nullable();
            $table->timestamp('registration_deadline')->nullable();
            $table->decimal('registration_fee', 10, 2)->default(0);

            // Vendor Marketplace
            $table->boolean('allows_vendors')->default(false);
            $table->timestamp('vendor_application_deadline')->nullable();
            $table->decimal('vendor_booth_fee', 10, 2)->nullable();
            $table->integer('max_vendor_booths')->nullable();

            // Images
            $table->string('banner_image')->nullable();
            $table->json('images')->nullable();

            // Church Hierarchy (visibility)
            $table->foreignId('conference_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('district_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('circuit_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('society_id')->nullable()->constrained()->nullOnDelete();
            $table->string('visibility', 50)->default('public'); // public, conference, district, circuit, society

            // Status
            $table->string('status', 50)->default('draft'); // draft, published, cancelled, completed
            $table->boolean('is_featured')->default(false);

            $table->timestamps();

            // Indexes
            $table->index('start_date');
            $table->index('category');
            $table->index('status');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('events');
    }
};
