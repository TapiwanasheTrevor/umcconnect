<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('event_vendors', function (Blueprint $table) {
            $table->id();
            $table->foreignId('event_id')->constrained()->onDelete('cascade');
            $table->foreignId('business_id')->constrained()->onDelete('cascade');
            $table->foreignId('user_id')->constrained()->onDelete('cascade');

            // Application
            $table->string('application_status', 50)->default('pending'); // pending, approved, rejected
            $table->string('booth_number', 50)->nullable();
            $table->string('booth_size', 50)->nullable(); // small, medium, large
            $table->text('products_description')->nullable();

            // Payment
            $table->string('payment_status', 50)->default('pending');
            $table->string('payment_method', 50)->nullable();
            $table->string('payment_reference')->nullable();

            // Review
            $table->foreignId('reviewed_by_id')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('reviewed_at')->nullable();
            $table->text('rejection_reason')->nullable();

            $table->timestamps();

            // One vendor per event
            $table->unique(['event_id', 'business_id']);

            // Indexes
            $table->index('event_id');
            $table->index('business_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('event_vendors');
    }
};
