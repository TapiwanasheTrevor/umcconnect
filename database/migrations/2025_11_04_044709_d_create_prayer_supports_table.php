<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('prayer_supports', function (Blueprint $table) {
            $table->id();
            $table->foreignId('prayer_request_id')->constrained()->onDelete('cascade');
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->text('message')->nullable();
            $table->timestamps();

            // One support per user per prayer request
            $table->unique(['prayer_request_id', 'user_id']);

            // Indexes
            $table->index('prayer_request_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('prayer_supports');
    }
};
