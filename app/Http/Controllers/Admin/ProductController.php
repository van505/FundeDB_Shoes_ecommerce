<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Brand;
use App\Models\Category;
use App\Models\Inventory;
use App\Models\InventoryMovement;
use App\Models\Product;
use App\Models\ProductImage;
use App\Models\ProductVariant;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    public function index(): Response
    {
        $products = Product::with(['brand', 'category', 'primaryImage'])
            ->withCount('variants')
            ->latest()
            ->paginate(15);

        return Inertia::render('Admin/Products/Index', [
            'products' => $products,
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/Products/Create', [
            'brands'     => Brand::orderBy('name')->get(),
            'categories' => Category::with('parent')->get(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $request->validate([
            'brand_id'    => 'required|exists:brands,id',
            'category_id' => 'required|exists:categories,id',
            'name'        => 'required|string|max:255',
            'description' => 'nullable|string',
            'active'      => 'boolean',
        ]);

        $product = Product::create($request->only(
            'brand_id', 'category_id', 'name', 'description', 'active'
        ));

        return redirect()->route('admin.products.show', $product)
            ->with('success', 'Product created. Now add variants.');
    }

    public function show(Product $product): Response
    {
        $product->load([
            'brand', 'category', 'images',
            'variants.size', 'variants.color', 'variants.inventory',
        ]);

        return Inertia::render('Admin/Products/Show', [
            'product' => $product,
        ]);
    }

    public function edit(Product $product): Response
    {
        $product->load(['brand', 'category', 'images', 'variants.size', 'variants.color', 'variants.inventory']);

        return Inertia::render('Admin/Products/Edit', [
            'product'    => $product,
            'brands'     => Brand::orderBy('name')->get(),
            'categories' => Category::with('parent')->get(),
        ]);
    }

    public function update(Request $request, Product $product): RedirectResponse
    {
        $request->validate([
            'brand_id'    => 'required|exists:brands,id',
            'category_id' => 'required|exists:categories,id',
            'name'        => 'required|string|max:255',
            'description' => 'nullable|string',
            'active'      => 'boolean',
        ]);

        $product->update($request->only(
            'brand_id', 'category_id', 'name', 'description', 'active'
        ));

        return back()->with('success', 'Product updated.');
    }

    public function destroy(Product $product): RedirectResponse
    {
        $product->update(['active' => false]);
        return redirect()->route('admin.products.index')
            ->with('success', 'Product deactivated.');
    }
}
