<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
//I added belllow
use App\Http\Controllers\ProductController;

// Import the CheckoutController to handle customer purchase requests.
use App\Http\Controllers\CheckoutController;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';

// This route displays supermarket products

Route::get('/products', [ProductController::class, 'index']);

// New route 
// Display the React products page

//-----------/shop route.---------------------
Route::get('/shop', function () {
    return Inertia::render('products');
});
//--------/home route----------
// Display the React products page
Route::get('/shop', function() {
    return Inertia::render('products');
});

// Display Avi's Green Basket homepage
Route::get('/home', function() {
    return Inertia::render('home');
});

// added route
Route::get('/products/', [ProductController::class, 'index']);
Route::get('/products/{id}', [ProductController::class, 'show']);

// Process a simulated supermarket purchase.

Route::post('/checkout', [CheckoutController::class, 'store']);

// Display the receipt page after a successful simulated purchase.
Route::get('/receipt', function () {
    return Inertia::render('receipt');
});