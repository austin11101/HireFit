<?php

use App\Http\Controllers\DemoController;
use App\Http\Middleware\DemoIdentity;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {
    Route::get('/health', [DemoController::class, 'health']);
    Route::middleware(DemoIdentity::class)->group(function () {
        Route::get('/workspace', [DemoController::class, 'workspace']);
        Route::post('/applications', [DemoController::class, 'submit']);
        Route::post('/applications/{id}/cv', [DemoController::class, 'attach']);
        Route::post('/applications/{id}/assess', [DemoController::class, 'assess']);
        Route::post('/applications/{id}/reject', [DemoController::class, 'reject']);
        Route::post('/applications/{id}/review', [DemoController::class, 'review']);
        Route::post('/applications/{id}/withdraw', [DemoController::class, 'withdraw']);
    });
});
