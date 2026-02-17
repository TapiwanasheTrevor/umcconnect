<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('notifications', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');

            // Content
            $table->string('type', 100); // message, event_registration, testimony, prayer_support, etc.
            $table->string('title');
            $table->text('message');

            // Reference
            $table->string('reference_type', 100)->nullable(); // business, event, discussion, etc.
            $table->unsignedBigInteger('reference_id')->nullable();

            // Status
            $table->boolean('is_read')->default(false);
            $table->timestamp('read_at')->nullable();

            // Firebase
            $table->string('firebase_notification_id')->nullable();

            $table->timestamps();

            // Indexes
            $table->index('user_id');
            $table->index('is_read');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('notifications');
    }
};
