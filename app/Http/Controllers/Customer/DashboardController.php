<?php

namespace App\Http\Controllers\Customer;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $user = Auth::user()->load('roles');

        $recentOrders = Order::with(['items'])
            ->where('user_id', Auth::id())
            ->latest('placed_at')
            ->limit(5)
            ->get();

        $orderStats = [
            'total'     => Order::where('user_id', Auth::id())->count(),
            'pending'   => Order::where('user_id', Auth::id())->where('status', 'Pending')->count(),
            'delivered' => Order::where('user_id', Auth::id())->where('status', 'Delivered')->count(),
        ];

        return Inertia::render('Customer/Dashboard', [
            'recentOrders' => $recentOrders,
            'orderStats'   => $orderStats,
        ]);
    }
}
