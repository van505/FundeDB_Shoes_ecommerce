<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Inventory;
use App\Models\InventoryMovement;
use App\Models\ProductVariant;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class InventoryController extends Controller
{
    public function index(): Response
    {
        $inventory = Inventory::with([
            'variant.product.brand',
            'variant.size',
            'variant.color',
        ])
        ->orderBy('stock_qty')
        ->paginate(20);

        return Inertia::render('Admin/Inventory/Index', [
            'inventory' => $inventory,
        ]);
    }

    public function adjust(Request $request, ProductVariant $variant): RedirectResponse
    {
        $request->validate([
            'qty_change'     => 'required|integer|not_in:0',
            'movement_type'  => 'required|in:IN,OUT,ADJUST',
            'reason'         => 'required|string|max:255',
        ]);

        $inventory = $variant->inventory;
        $newQty = $inventory->stock_qty + $request->qty_change;

        if ($newQty < 0) {
            return back()->withErrors(['qty_change' => 'Cannot reduce stock below zero.']);
        }

        $inventory->update(['stock_qty' => $newQty]);

        InventoryMovement::create([
            'variant_id'         => $variant->id,
            'qty_change'         => $request->qty_change,
            'movement_type'      => $request->movement_type,
            'reason'             => $request->reason,
            'created_by_user_id' => Auth::id(),
        ]);

        return back()->with('success', 'Stock updated successfully.');
    }
}
