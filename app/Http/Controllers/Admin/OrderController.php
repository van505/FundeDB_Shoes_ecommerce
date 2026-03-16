<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class OrderController extends Controller
{
    public function index(): Response
    {
        $orders = Order::with('user')
            ->latest()
            ->paginate(20);

        $statusCounts = Order::selectRaw('status, count(*) as count')
            ->groupBy('status')
            ->pluck('count', 'status');

        return Inertia::render('Admin/Orders/Index', [
            'orders'       => $orders,
            'statusCounts' => $statusCounts,
        ]);
    }

    public function show(Order $order): Response
    {
        $order->load([
            'user', 'items',
            'shippingAddress', 'billingAddress',
            'payments.paymentMethod',
            'shipments.shippingMethod', 'shipments.items.orderItem',
        ]);

        return Inertia::render('Admin/Orders/Show', [
            'order' => $order,
        ]);
    }

    public function update(Request $request, Order $order): RedirectResponse
    {
        $request->validate([
            'status' => 'required|in:Pending,Paid,Processing,Shipped,Delivered,Cancelled',
        ]);

        $data = ['status' => $request->status];

        if ($request->status === 'Cancelled') {
            $data['cancelled_at']   = now();
            $data['cancel_reason']  = $request->cancel_reason ?? 'Admin cancelled';
        }

        $order->update($data);

        return back()->with('success', "Order status updated to {$request->status}.");
    }
}
