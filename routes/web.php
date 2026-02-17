<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\MarketplaceController;
use App\Http\Controllers\MemberController;
use App\Http\Controllers\EventController;
use App\Http\Controllers\CommunityController;
use App\Http\Controllers\DiscussionController;
use App\Http\Controllers\PrayerRequestController;
use App\Http\Controllers\DevotionalController;
use App\Http\Controllers\ProfileController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

// Authenticated "create" routes must be registered before public wildcard routes
Route::middleware(['auth', 'verified'])->group(function () {
    // Dashboard
    Route::get('dashboard', [DashboardController::class, 'index'])->name('dashboard');

    // Marketplace actions
    Route::get('/marketplace/create', [MarketplaceController::class, 'create'])->name('marketplace.create');
    Route::post('/marketplace', [MarketplaceController::class, 'store'])->name('marketplace.store');
    Route::get('/marketplace/{business}/edit', [MarketplaceController::class, 'edit'])->name('marketplace.edit');
    Route::put('/marketplace/{business}', [MarketplaceController::class, 'update'])->name('marketplace.update');
    Route::delete('/marketplace/{business}', [MarketplaceController::class, 'destroy'])->name('marketplace.destroy');

    // Event actions
    Route::get('/events/create', [EventController::class, 'create'])->name('events.create');
    Route::post('/events', [EventController::class, 'store'])->name('events.store');
    Route::post('/events/{event}/register', [EventController::class, 'register'])->name('events.register');

    // Discussion actions
    Route::get('/discussions/create', [DiscussionController::class, 'create'])->name('discussions.create');
    Route::post('/discussions', [DiscussionController::class, 'store'])->name('discussions.store');
    Route::post('/discussions/{discussion}/replies', [DiscussionController::class, 'storeReply'])->name('discussions.replies.store');

    // Prayer request actions
    Route::get('/prayer-requests/create', [PrayerRequestController::class, 'create'])->name('prayer-requests.create');
    Route::post('/prayer-requests', [PrayerRequestController::class, 'store'])->name('prayer-requests.store');
    Route::post('/prayer-requests/{prayerRequest}/support', [PrayerRequestController::class, 'support'])->name('prayer-requests.support');

    // Profile
    Route::get('/profile/{user}', [ProfileController::class, 'show'])->name('profile.show');

    // Messages (Firestore-based)
    Route::get('/messages', [\App\Http\Controllers\MessageController::class, 'index'])->name('messages.index');

    // Notifications
    Route::get('/api/notifications', [\App\Http\Controllers\NotificationController::class, 'index'])->name('notifications.index');
    Route::post('/api/notifications/{notification}/read', [\App\Http\Controllers\NotificationController::class, 'markAsRead'])->name('notifications.read');
    Route::post('/api/notifications/read-all', [\App\Http\Controllers\NotificationController::class, 'markAllAsRead'])->name('notifications.read-all');
    Route::get('/api/notifications/unread-count', [\App\Http\Controllers\NotificationController::class, 'unreadCount'])->name('notifications.unread-count');
});

// Public browsing routes — accessible without login
Route::get('/marketplace', [MarketplaceController::class, 'index'])->name('marketplace.index');
Route::get('/marketplace/{business}', [MarketplaceController::class, 'show'])->name('marketplace.show');
Route::get('/members', [MemberController::class, 'index'])->name('members.index');
Route::get('/members/{user}', [MemberController::class, 'show'])->name('members.show');
Route::get('/events', [EventController::class, 'index'])->name('events.index');
Route::get('/events/{event}', [EventController::class, 'show'])->name('events.show');
Route::get('/community', [CommunityController::class, 'index'])->name('community.index');
Route::get('/discussions', [DiscussionController::class, 'index'])->name('discussions.index');
Route::get('/discussions/{discussion}', [DiscussionController::class, 'show'])->name('discussions.show');
Route::get('/prayer-requests', [PrayerRequestController::class, 'index'])->name('prayer-requests.index');
Route::get('/prayer-requests/{prayerRequest}', [PrayerRequestController::class, 'show'])->name('prayer-requests.show');
Route::get('/devotionals', [DevotionalController::class, 'index'])->name('devotionals.index');
Route::get('/devotionals/{devotional}', [DevotionalController::class, 'show'])->name('devotionals.show');

require __DIR__.'/settings.php';
