<?php

use App\Http\Controllers\Admin;
use App\Http\Controllers\Customer;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\Shop;
use Illuminate\Support\Facades\Route;

// ──────────────────────────────────────────────────────────────────────────────
// Public – Shop
// ──────────────────────────────────────────────────────────────────────────────
Route::get('/', [Shop\HomeController::class, 'index'])->name('home');
Route::get('/shop', [Shop\ProductController::class, 'index'])->name('shop.index');
Route::get('/shop/{product}', [Shop\ProductController::class, 'show'])->name('shop.show');

// ──────────────────────────────────────────────────────────────────────────────
// Authenticated – Customer
// ──────────────────────────────────────────────────────────────────────────────
Route::middleware(['auth', 'verified'])->group(function () {

    // Dashboard
    Route::get('/dashboard', [Customer\DashboardController::class, 'index'])->name('dashboard');

    // Cart
    Route::get('/cart', [Customer\CartController::class, 'index'])->name('cart.index');
    Route::post('/cart', [Customer\CartController::class, 'store'])->name('cart.store');
    Route::patch('/cart/{cartItem}', [Customer\CartController::class, 'update'])->name('cart.update');
    Route::delete('/cart/{cartItem}', [Customer\CartController::class, 'destroy'])->name('cart.destroy');

    // Wishlist
    Route::get('/wishlist', [Customer\WishlistController::class, 'index'])->name('wishlist.index');
    Route::post('/wishlist', [Customer\WishlistController::class, 'store'])->name('wishlist.store');
    Route::delete('/wishlist/{wishlistItem}', [Customer\WishlistController::class, 'destroy'])->name('wishlist.destroy');

    // Profile (Breeze)
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

// ──────────────────────────────────────────────────────────────────────────────
// Admin – role:Admin gate
// ──────────────────────────────────────────────────────────────────────────────
Route::middleware(['auth', 'role:Admin,Staff'])->prefix('admin')->name('admin.')->group(function () {

    Route::get('/', [Admin\DashboardController::class, 'index'])->name('dashboard');

    // Products
    Route::resource('products', Admin\ProductController::class);

    // Inventory
    Route::get('/inventory', [Admin\InventoryController::class, 'index'])->name('inventory.index');
    Route::post('/inventory/{variant}/adjust', [Admin\InventoryController::class, 'adjust'])->name('inventory.adjust');

    // Orders
    Route::get('/orders', [Admin\OrderController::class, 'index'])->name('orders.index');
    Route::get('/orders/{order}', [Admin\OrderController::class, 'show'])->name('orders.show');
    Route::patch('/orders/{order}', [Admin\OrderController::class, 'update'])->name('orders.update');
});

require __DIR__.'/auth.php';
