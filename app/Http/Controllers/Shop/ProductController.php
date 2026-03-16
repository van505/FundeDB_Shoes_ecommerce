<?php

namespace App\Http\Controllers\Shop;

use App\Http\Controllers\Controller;
use App\Models\Brand;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    public function index(Request $request): Response
    {
        $query = Product::with(['brand', 'category', 'primaryImage'])
            ->where('active', true);

        // Filters
        if ($request->filled('brand')) {
            $query->whereHas('brand', fn($q) => $q->where('name', $request->brand));
        }
        if ($request->filled('category')) {
            $query->whereHas('category', fn($q) => $q->where('id', $request->category));
        }
        if ($request->filled('min_price') || $request->filled('max_price')) {
            $query->whereHas('variants', function ($q) use ($request) {
                if ($request->filled('min_price')) {
                    $q->where('price', '>=', $request->min_price);
                }
                if ($request->filled('max_price')) {
                    $q->where('price', '<=', $request->max_price);
                }
            });
        }
        if ($request->filled('search')) {
            $query->where('name', 'like', "%{$request->search}%");
        }

        $products = $query->paginate(12)->withQueryString();

        return Inertia::render('Shop/Index', [
            'products'   => $products,
            'brands'     => Brand::orderBy('name')->get(['id', 'name']),
            'categories' => Category::with('parent')->get(['id', 'name', 'parent_category_id']),
            'filters'    => $request->only(['brand', 'category', 'min_price', 'max_price', 'search']),
        ]);
    }

    public function show(Product $product): Response
    {
        $product->load([
            'brand',
            'category',
            'images',
            'variants.size',
            'variants.color',
            'variants.inventory',
            'approvedReviews.user',
        ]);

        return Inertia::render('Shop/Show', [
            'product' => $product,
        ]);
    }
}
