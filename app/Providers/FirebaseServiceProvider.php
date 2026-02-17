<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use Kreait\Firebase\Factory;
use Kreait\Firebase\Contract\Auth;
use Kreait\Firebase\Contract\Database;
use Kreait\Firebase\Contract\Firestore;
use Kreait\Firebase\Contract\Messaging;
use Kreait\Firebase\Contract\Storage;

class FirebaseServiceProvider extends ServiceProvider
{
    /**
     * Register services.
     */
    public function register(): void
    {
        $this->app->singleton('firebase', function ($app) {
            $credentialsPath = config('firebase.credentials');

            if (!file_exists($credentialsPath)) {
                // If credentials file doesn't exist, return a factory without credentials
                // This allows the app to run without Firebase until credentials are added
                return (new Factory());
            }

            return (new Factory())
                ->withServiceAccount($credentialsPath)
                ->withDatabaseUri(config('firebase.database_url'));
        });

        // Register specific Firebase services
        $this->app->singleton(Auth::class, function ($app) {
            return $app->make('firebase')->createAuth();
        });

        $this->app->singleton(Database::class, function ($app) {
            return $app->make('firebase')->createDatabase();
        });

        $this->app->singleton(Firestore::class, function ($app) {
            return $app->make('firebase')->createFirestore();
        });

        $this->app->singleton(Messaging::class, function ($app) {
            return $app->make('firebase')->createMessaging();
        });

        $this->app->singleton(Storage::class, function ($app) {
            return $app->make('firebase')->createStorage();
        });
    }

    /**
     * Bootstrap services.
     */
    public function boot(): void
    {
        //
    }
}
