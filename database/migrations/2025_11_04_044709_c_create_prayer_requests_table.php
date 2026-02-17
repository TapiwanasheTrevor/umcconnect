<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('prayer_requests', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');

            // Content
            $table->string('title')->nullable();
            $table->text('request');
            $table->string('category', 100)->nullable(); // health, family, business, guidance, etc.

            // Privacy
            $table->boolean('is_anonymous')->default(false);
            $table->string('visibility', 50)->default('public'); // public, society, circuit, district, conference

            // Status
            $table->string('status', 50)->default('active'); // active, answered, archived
            $table->text('answered_testimony')->nullable();
            $table->timestamp('answered_at')->nullable();

            $table->timestamps();

            // Indexes
            $table->index('user_id');
            $table->index('status');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('prayer_requests');
    }
};
