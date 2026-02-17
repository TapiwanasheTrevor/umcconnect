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
        Schema::create('event_registrations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('event_id')->constrained()->onDelete('cascade');
            $table->foreignId('user_id')->constrained()->onDelete('cascade');

            // Registration Details
            $table->string('status', 50)->default('registered'); // registered, attended, cancelled
            $table->string('payment_status', 50)->default('pending'); // pending, paid, refunded
            $table->string('payment_method', 50)->nullable(); // ecocash, onemoney, cash, etc.
            $table->string('payment_reference')->nullable();

            // Additional Info
            $table->text('notes')->nullable();

            $table->timestamps();

            // One registration per user per event
            $table->unique(['event_id', 'user_id']);

            // Indexes
            $table->index('event_id');
            $table->index('user_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('event_registrations');
    }
};
