<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use App\Services\ExpireOffers;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

Artisan::command('demo:expire-offers', function () {
    app(ExpireOffers::class)->run();
})->purpose('Expire elapsed prototype offers');
