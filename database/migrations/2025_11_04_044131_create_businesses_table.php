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
        Schema::create('businesses', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('name');
            $table->text('description');
            $table->string('category', 100);
            $table->string('subcategory', 100)->nullable();

            // Contact
            $table->string('email')->nullable();
            $table->string('phone', 20);
            $table->string('whatsapp', 20)->nullable();
            $table->string('website')->nullable();

            // Location
            $table->text('address')->nullable();
            $table->string('city', 100)->nullable();
            $table->decimal('location_lat', 10, 8)->nullable();
            $table->decimal('location_lng', 11, 8)->nullable();

            // Business Details
            $table->string('logo')->nullable();
            $table->json('images')->nullable();
            $table->json('operating_hours')->nullable();

            // Payment Methods
            $table->boolean('accepts_ecocash')->default(false);
            $table->string('ecocash_number', 20)->nullable();
            $table->boolean('accepts_onemoney')->default(false);
            $table->string('onemoney_number', 20)->nullable();
            $table->boolean('accepts_innbucks')->default(false);
            $table->string('innbucks_number', 20)->nullable();
            $table->boolean('accepts_cash')->default(true);

            // Faith Integration
            $table->boolean('ethics_pledge_signed')->default(false);
            $table->timestamp('ethics_pledge_signed_at')->nullable();

            // Status
            $table->boolean('is_verified')->default(false);
            $table->boolean('is_active')->default(true);
            $table->boolean('featured')->default(false);

            $table->timestamps();

            // Indexes
            $table->index('category');
            $table->index('user_id');
            $table->index('is_active');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('businesses');
    }
};
