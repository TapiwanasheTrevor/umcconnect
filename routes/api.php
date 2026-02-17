<?php

use App\Http\Controllers\API\AuthController;
use App\Http\Controllers\API\ProfileController;
use App\Http\Controllers\API\BusinessController;
use App\Http\Controllers\API\EventController;
use App\Http\Controllers\API\DevotionalController;
use App\Http\Controllers\API\PrayerRequestController;
use App\Http\Controllers\API\DiscussionController;
use App\Http\Controllers\API\NotificationController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

// Public routes (no authentication required)
Route::prefix('auth')->group(function () {
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);
});

// Protected routes (require authentication)
Route::middleware('auth:sanctum')->group(function () {

    // Auth routes
    Route::prefix('auth')->group(function () {
        Route::post('/logout', [AuthController::class, 'logout']);
        Route::get('/me', [AuthController::class, 'me']);
        Route::post('/refresh', [AuthController::class, 'refresh']);
    });

    // Profile routes
    Route::prefix('profile')->group(function () {
        Route::get('/', [ProfileController::class, 'show']);
        Route::put('/', [ProfileController::class, 'update']);
        Route::post('/upload-image', [ProfileController::class, 'uploadImage']);
    });

    // Member directory
    Route::get('/members', [ProfileController::class, 'index']);
    Route::get('/members/{id}', [ProfileController::class, 'showUser']);

    // Business/Marketplace routes
    Route::prefix('businesses')->group(function () {
        Route::get('/', [BusinessController::class, 'index']);
        Route::get('/{id}', [BusinessController::class, 'show']);
        Route::post('/', [BusinessController::class, 'store']);
        Route::put('/{id}', [BusinessController::class, 'update']);
        Route::delete('/{id}', [BusinessController::class, 'destroy']);

        // Business images
        Route::post('/{id}/upload-logo', [BusinessController::class, 'uploadLogo']);
        Route::post('/{id}/upload-images', [BusinessController::class, 'uploadImages']);

        // Testimonies
        Route::get('/{id}/testimonies', [BusinessController::class, 'getTestimonies']);
        Route::post('/{id}/testimonies', [BusinessController::class, 'storeTestimony']);
    });

    // Event routes
    Route::prefix('events')->group(function () {
        Route::get('/', [EventController::class, 'index']);
        Route::get('/{id}', [EventController::class, 'show']);
        Route::post('/', [EventController::class, 'store']);
        Route::put('/{id}', [EventController::class, 'update']);
        Route::delete('/{id}', [EventController::class, 'destroy']);

        // Event registration
        Route::post('/{id}/register', [EventController::class, 'register']);
        Route::delete('/{id}/register', [EventController::class, 'cancelRegistration']);
        Route::get('/{id}/registrations', [EventController::class, 'getRegistrations']);

        // Vendor applications
        Route::post('/{id}/vendors', [EventController::class, 'applyAsVendor']);
        Route::get('/{id}/vendors', [EventController::class, 'getVendors']);
        Route::put('/{eventId}/vendors/{vendorId}', [EventController::class, 'updateVendorStatus']);
    });

    // Devotional routes
    Route::prefix('devotionals')->group(function () {
        Route::get('/', [DevotionalController::class, 'index']);
        Route::get('/today', [DevotionalController::class, 'today']);
        Route::get('/{id}', [DevotionalController::class, 'show']);
        Route::post('/', [DevotionalController::class, 'store']);
        Route::put('/{id}', [DevotionalController::class, 'update']);
        Route::delete('/{id}', [DevotionalController::class, 'destroy']);
    });

    // Prayer Request routes
    Route::prefix('prayer-requests')->group(function () {
        Route::get('/', [PrayerRequestController::class, 'index']);
        Route::get('/{id}', [PrayerRequestController::class, 'show']);
        Route::post('/', [PrayerRequestController::class, 'store']);
        Route::put('/{id}', [PrayerRequestController::class, 'update']);
        Route::delete('/{id}', [PrayerRequestController::class, 'destroy']);

        // Prayer support
        Route::post('/{id}/support', [PrayerRequestController::class, 'support']);
        Route::delete('/{id}/support', [PrayerRequestController::class, 'removeSupport']);
    });

    // Discussion/Forum routes
    Route::prefix('discussions')->group(function () {
        Route::get('/', [DiscussionController::class, 'index']);
        Route::get('/{id}', [DiscussionController::class, 'show']);
        Route::post('/', [DiscussionController::class, 'store']);
        Route::put('/{id}', [DiscussionController::class, 'update']);
        Route::delete('/{id}', [DiscussionController::class, 'destroy']);

        // Replies
        Route::post('/{id}/replies', [DiscussionController::class, 'reply']);
        Route::put('/{discussionId}/replies/{replyId}', [DiscussionController::class, 'updateReply']);
        Route::delete('/{discussionId}/replies/{replyId}', [DiscussionController::class, 'deleteReply']);
    });

    // Notification routes
    Route::prefix('notifications')->group(function () {
        Route::get('/', [NotificationController::class, 'index']);
        Route::get('/unread-count', [NotificationController::class, 'unreadCount']);
        Route::post('/{id}/mark-as-read', [NotificationController::class, 'markAsRead']);
        Route::post('/mark-all-as-read', [NotificationController::class, 'markAllAsRead']);
        Route::delete('/{id}', [NotificationController::class, 'destroy']);
        Route::delete('/read/all', [NotificationController::class, 'deleteAllRead']);
    });
});
