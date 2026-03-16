<?php

namespace App\Http\Controllers\Shop;

use App\Http\Controllers\Controller;
use App\Models\Brand;
use App\Models\Category;
use App\Models\Product;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function index(): Response
    {
        $featured = Product::with(['brand', 'primaryImage'])
            ->where('active', true)
            ->inRandomOrder()
            ->limit(8)
            ->get();

        $brands = Brand::limit(6)->get();

        $categories = Category::whereNull('parent_category_id')->with('children')->get();

        return Inertia::render('Home', [
            'featured'   => $featured,
            'brands'     => $brands,
            'categories' => $categories,
        ]);
    }
}
