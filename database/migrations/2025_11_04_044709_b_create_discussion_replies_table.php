<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('discussion_replies', function (Blueprint $table) {
            $table->id();
            $table->foreignId('discussion_id')->constrained()->onDelete('cascade');
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->foreignId('parent_reply_id')->nullable()->constrained('discussion_replies')->onDelete('cascade');
            $table->text('content');
            $table->timestamps();

            // Indexes
            $table->index('discussion_id');
            $table->index('user_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('discussion_replies');
    }
};
