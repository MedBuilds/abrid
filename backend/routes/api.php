<?php

use App\Http\Controllers\Api\AdminReservationController;
use App\Http\Controllers\Api\AdminReviewController;
use App\Http\Controllers\Api\AdminStatsController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\PaymentController;
use App\Http\Controllers\Api\ReservationController;
use App\Http\Controllers\Api\ReviewController;
use App\Http\Controllers\Api\VehicleController;
use App\Http\Controllers\Api\VehicleImageController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {

    Route::post('register', [AuthController::class, 'register']);
    Route::post('login', [AuthController::class, 'login'])->middleware('throttle:5,1');


    Route::get('categories', [CategoryController::class, 'index']);
    Route::get('vehicles', [VehicleController::class, 'index']);
    Route::get('vehicles/{vehicle}', [VehicleController::class, 'show']);

    Route::get('vehicles/{vehicle}/quote', [ReservationController::class, 'quote']);

    Route::get('vehicles/{vehicle}/reviews', [ReviewController::class, 'index']);



    Route::middleware('auth:sanctum')->group(function () {
        Route::post('logout', [AuthController::class, 'logout']);
        Route::get('me', [AuthController::class, 'me']);

        Route::get('reservations', [ReservationController::class, 'index']);
        Route::post('reservations', [ReservationController::class, 'store']);
        Route::get('reservations/{reservation}', [ReservationController::class, 'show']);
        Route::patch('reservations/{reservation}/cancel', [ReservationController::class, 'cancel']);

        Route::post('reservations/{reservation}/pay', [PaymentController::class, 'store'])
            ->middleware('throttle:10,1');

        Route::post('reservations/{reservation}/review', [ReviewController::class, 'store'])
            ->middleware('throttle:10,1');
    });

    Route::middleware(['auth:sanctum', 'admin'])->prefix('admin')->group(function(){

        Route::post('vehicles', [VehicleController::class, 'store']);
        Route::put('vehicles/{vehicle}', [VehicleController::class, 'update']);
        Route::delete('vehicles/{vehicle}', [VehicleController::class, 'destroy']);

        Route::post('categories', [CategoryController::class, 'store']);
        Route::put('categories/{category}', [CategoryController::class, 'update']);
        Route::delete('categories/{category}', [CategoryController::class, 'destroy']);

        Route::post('vehicles/{vehicle}/images', [VehicleImageController::class, 'store']);
        Route::patch('vehicle-images/{image}/primary', [VehicleImageController::class, 'setPrimary']);
        Route::delete('vehicle-images/{image}', [VehicleImageController::class, 'destroy']);

        Route::get('reservations', [AdminReservationController::class, 'index']);
        Route::get('reservations/{reservation}', [AdminReservationController::class, 'show']);
        Route::get('stats', AdminStatsController::class);

        Route::get('reviews', [AdminReviewController::class, 'index']);
        Route::patch('reviews/{review}', [AdminReviewController::class, 'update']);
    });
});