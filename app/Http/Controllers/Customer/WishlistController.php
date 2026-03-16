<?php

namespace App\Http\Controllers\Customer;

use App\Http\Controllers\Controller;
use App\Models\WishlistItem;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class WishlistController extends Controller
{
    public function index(): Response
    {
        $wishlist = Auth::user()->wishlist()
            ?->load(['items.product.primaryImage', 'items.product.brand']);

        return Inertia::render('Customer/Wishlist', [
            'wishlist' => $wishlist,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $request->validate(['product_id' => 'required|exists:products,id']);

        $wishlist = Auth::user()->wishlist;

        WishlistItem::firstOrCreate([
            'wishlist_id' => $wishlist->id,
            'product_id'  => $request->product_id,
        ]);

        return back()->with('success', 'Added to wishlist!');
    }

    public function destroy(WishlistItem $wishlistItem): RedirectResponse
    {
        $wishlistItem->delete();
        return back()->with('success', 'Removed from wishlist.');
    }
}
