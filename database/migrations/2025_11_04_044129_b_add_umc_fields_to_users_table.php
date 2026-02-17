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
        Schema::table('users', function (Blueprint $table) {
            // Replace 'name' with 'first_name' and 'last_name'
            $table->dropColumn('name');
            $table->string('first_name', 100)->after('id');
            $table->string('last_name', 100)->after('first_name');

            $table->string('phone', 20)->nullable()->unique()->after('email');
            $table->string('profile_image')->nullable()->after('password');
            $table->text('bio')->nullable()->after('profile_image');

            // Church Hierarchy
            $table->foreignId('conference_id')->nullable()->constrained()->nullOnDelete()->after('bio');
            $table->foreignId('district_id')->nullable()->constrained()->nullOnDelete()->after('conference_id');
            $table->foreignId('circuit_id')->nullable()->constrained()->nullOnDelete()->after('district_id');
            $table->foreignId('society_id')->nullable()->constrained()->nullOnDelete()->after('circuit_id');

            // Verification
            $table->timestamp('phone_verified_at')->nullable()->after('email_verified_at');
            $table->timestamp('church_verified_at')->nullable()->after('phone_verified_at');
            $table->foreignId('verified_by_steward_id')->nullable()->constrained('users')->nullOnDelete()->after('church_verified_at');

            // Professional Info
            $table->string('profession')->nullable()->after('verified_by_steward_id');
            $table->json('skills')->nullable()->after('profession');
            $table->json('interests')->nullable()->after('skills');

            // Status
            $table->boolean('is_active')->default(true)->after('interests');
            $table->boolean('is_admin')->default(false)->after('is_active');

            // Firebase
            $table->string('firebase_uid')->nullable()->unique()->after('is_admin');
            $table->string('fcm_token')->nullable()->after('firebase_uid');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            // Restore 'name' column and drop 'first_name' and 'last_name'
            $table->dropColumn(['first_name', 'last_name']);
            $table->string('name')->after('id');

            $table->dropColumn([
                'phone', 'profile_image', 'bio',
                'conference_id', 'district_id', 'circuit_id', 'society_id',
                'phone_verified_at', 'church_verified_at', 'verified_by_steward_id',
                'profession', 'skills', 'interests',
                'is_active', 'is_admin',
                'firebase_uid', 'fcm_token'
            ]);
        });
    }
};
