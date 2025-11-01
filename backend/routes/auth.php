<?php

use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\Auth\RegisterController;
use Illuminate\Support\Facades\Route;

Route::controller(RegisterController::class)->group(function() {

    Route::post('/register',  "register")
        ->name("auth.register");

});

Route::controller(LoginController::class)->group(function() {

    Route::post('/login',  "login")
        ->name("auth.login");

});
