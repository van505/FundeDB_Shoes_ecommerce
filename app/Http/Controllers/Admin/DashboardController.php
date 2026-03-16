<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $stats = [
            'total_users'    => User::count(),
            'total_products' => Product::where('active', true)->count(),
            'total_orders'   => Order::count(),
            'revenue'        => Order::whereIn('status', ['Paid', 'Processing', 'Shipped', 'Delivered'])
                                      ->sum('grand_total'),
            'pending_orders' => Order::where('status', 'Pending')->count(),
            'low_stock'      => DB::table('inventory')->where('stock_qty', '<=', 5)->count(),
        ];

        $recentOrders = Order::with('user')
            ->latest()
            ->limit(10)
            ->get();

        $topProducts = Product::withCount('variants')
            ->with('brand')
            ->orderByDesc('variants_count')
            ->limit(5)
            ->get();

        return Inertia::render('Admin/Dashboard', [
            'stats'        => $stats,
            'recentOrders' => $recentOrders,
            'topProducts'  => $topProducts,
        ]);
    }
}
