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
        Schema::create('testimonies', function (Blueprint $table) {
            $table->id();
            $table->foreignId('business_id')->constrained()->onDelete('cascade');
            $table->foreignId('user_id')->constrained()->onDelete('cascade');

            // Testimony Content
            $table->string('title')->nullable();
            $table->text('content');

            // Faith-based Attributes (instead of star ratings)
            $table->boolean('is_trustworthy')->default(true);
            $table->boolean('is_quality_service')->default(true);
            $table->boolean('is_fair_pricing')->default(true);
            $table->boolean('is_timely')->default(true);
            $table->boolean('would_recommend')->default(true);

            // Status
            $table->boolean('is_approved')->default(false);
            $table->foreignId('approved_by_id')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('approved_at')->nullable();

            $table->timestamps();

            // One testimony per user per business
            $table->unique(['business_id', 'user_id']);

            // Indexes
            $table->index('business_id');
            $table->index('user_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('testimonies');
    }
};
