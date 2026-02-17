#!/bin/bash
set -e

cd /var/www/html

# Remove Vite dev server hot file if present
rm -f public/hot

# Cache configuration for production
php artisan config:cache
php artisan route:cache
php artisan view:cache

# Run migrations
php artisan migrate --force

# Seed if database is empty (first deploy)
php artisan db:seed --force 2>/dev/null || true

# Create storage link
php artisan storage:link 2>/dev/null || true

# Start supervisor (manages nginx + php-fpm + queue worker)
exec /usr/bin/supervisord -c /etc/supervisor/conf.d/supervisord.conf
