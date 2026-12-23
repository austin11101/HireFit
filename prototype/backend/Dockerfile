FROM php:8.4-cli
RUN apt-get update && apt-get install -y --no-install-recommends libpq-dev libxml2-dev libonig-dev libzip-dev unzip git \
    && docker-php-ext-install pdo_pgsql mbstring dom xml xmlwriter zip \
    && rm -rf /var/lib/apt/lists/*
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer
WORKDIR /app
COPY composer.json composer.lock ./
RUN composer install --no-interaction --prefer-dist --no-scripts
COPY . .
RUN printf 'upload_max_filesize=5M\npost_max_size=6M\n' > /usr/local/etc/php/conf.d/hirefit-uploads.ini
RUN composer dump-autoload --optimize --no-interaction && touch .env
EXPOSE 8000
CMD ["php", "artisan", "serve", "--no-reload", "--host=0.0.0.0", "--port=8000"]
