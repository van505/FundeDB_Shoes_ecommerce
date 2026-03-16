<?php

namespace App\Http\Controllers\Customer;

use App\Http\Controllers\Controller;
use App\Models\Cart;
use App\Models\CartItem;
use App\Models\ProductVariant;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class CartController extends Controller
{
    private function getOrCreateCart(): Cart
    {
        return Cart::firstOrCreate(
            ['user_id' => Auth::id(), 'is_active' => true],
        );
    }

    public function index(): Response
    {
        $cart = Cart::with(['items.variant.product.primaryImage', 'items.variant.size', 'items.variant.color'])
            ->where('user_id', Auth::id())
            ->where('is_active', true)
            ->first();

        return Inertia::render('Customer/Cart', [
            'cart' => $cart,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $request->validate([
            'variant_id' => 'required|exists:product_variants,id',
            'quantity'   => 'required|integer|min:1|max:10',
        ]);

        $variant = ProductVariant::with('inventory')->findOrFail($request->variant_id);

        if ($variant->inventory->stock_qty < $request->quantity) {
            return back()->withErrors(['quantity' => 'Not enough stock available.']);
        }

        $cart = $this->getOrCreateCart();

        $existing = CartItem::where('cart_id', $cart->id)
            ->where('variant_id', $variant->id)
            ->first();

        if ($existing) {
            $existing->increment('quantity', $request->quantity);
        } else {
            CartItem::create([
                'cart_id'    => $cart->id,
                'variant_id' => $variant->id,
                'quantity'   => $request->quantity,
                'unit_price' => $variant->price,
            ]);
        }

        return back()->with('success', 'Added to cart!');
    }

    public function update(Request $request, CartItem $cartItem): RedirectResponse
    {
        $request->validate(['quantity' => 'required|integer|min:1|max:10']);
        $cartItem->update(['quantity' => $request->quantity]);

        return back()->with('success', 'Cart updated.');
    }

    public function destroy(CartItem $cartItem): RedirectResponse
    {
        $cartItem->delete();
        return back()->with('success', 'Item removed.');
    }
}
