<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return response()->json(['service' => 'hirefit-prototype', 'health' => '/api/v1/health']);
});
