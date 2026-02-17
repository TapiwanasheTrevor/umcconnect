<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('devotionals', function (Blueprint $table) {
            $table->id();
            $table->foreignId('author_id')->nullable()->constrained('users')->nullOnDelete();

            // Content
            $table->string('title');
            $table->date('date');
            $table->string('scripture_reference');
            $table->text('scripture_text');
            $table->text('reflection');
            $table->text('prayer');

            // Metadata
            $table->string('theme')->nullable();
            $table->json('tags')->nullable();
            $table->string('image')->nullable();

            // Status
            $table->string('status', 50)->default('draft'); // draft, published, archived
            $table->timestamp('published_at')->nullable();

            $table->timestamps();

            // Indexes
            $table->index('date');
            $table->index('status');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('devotionals');
    }
};
