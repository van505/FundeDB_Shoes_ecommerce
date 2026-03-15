<?php

namespace Database\Seeders;

use App\Models\Brand;
use App\Models\Category;
use App\Models\Color;
use App\Models\Inventory;
use App\Models\InventoryMovement;
use App\Models\Product;
use App\Models\ProductImage;
use App\Models\ProductVariant;
use App\Models\Size;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $brands     = Brand::all()->keyBy('name');
        $sizes      = Size::all()->keyBy('code');
        $colors     = Color::all()->keyBy('code');

        // Get subcategory IDs keyed by "Parent > Child"
        $categories = [];
        foreach (Category::with('parent')->whereNotNull('parent_category_id')->get() as $cat) {
            $key = $cat->parent->name . ' > ' . $cat->name;
            $categories[$key] = $cat;
        }

        // ──────────────────────────────────────────────
        // 12 Products with complex variant matrices
        // ──────────────────────────────────────────────
        $products = [
            [
                'name'        => 'Air Max Pulse',
                'brand'       => 'Nike',
                'category'    => 'Men > Running',
                'description' => 'The Air Max Pulse draws inspiration from the London music scene. The textile-wrapped midsole and vacuum-sealed Nike Air cushioning deliver a look as comfortable as it feels.',
                'base_price'  => 6995.00,
                'image'       => 'https://placehold.co/600x600/1A1A2E/E94560?text=Air+Max+Pulse',
                'sizes'       => ['US8', 'US9', 'US10', 'US11', 'US12'],
                'colors'      => ['BLK', 'WHT', 'RED'],
            ],
            [
                'name'        => 'Ultraboost Light',
                'brand'       => 'Adidas',
                'category'    => 'Men > Running',
                'description' => 'Experience epic energy with the new Ultraboost Light. The BOOST midsole uses 30% bio-based content and delivers incredible energy return.',
                'base_price'  => 9500.00,
                'image'       => 'https://placehold.co/600x600/1A1A2E/D4A853?text=Ultraboost+Light',
                'sizes'       => ['US7', 'US8', 'US9', 'US10', 'US11', 'US12'],
                'colors'      => ['BLK', 'WHT', 'NVY'],
            ],
            [
                'name'        => '574 Core',
                'brand'       => 'New Balance',
                'category'    => 'Men > Lifestyle',
                'description' => 'The 574 is the quintessential New Balance lifestyle sneaker. With a comfortable ENCAP midsole and classic design lines, it transitions seamlessly from gym to street.',
                'base_price'  => 4995.00,
                'image'       => 'https://placehold.co/600x600/1A1A2E/6B7280?text=NB+574+Core',
                'sizes'       => ['US7', 'US8', 'US9', 'US10', 'US11'],
                'colors'      => ['GRY', 'NVY', 'OLV', 'BRG'],
            ],
            [
                'name'        => 'RS-X Reinvention',
                'brand'       => 'Puma',
                'category'    => 'Men > Casual',
                'description' => 'Bold design meets retro running DNA. The RS-X Reinvention reimagines the original with exaggerated proportions, loud color combos, and chunky silhouette.',
                'base_price'  => 5495.00,
                'image'       => 'https://placehold.co/600x600/1A1A2E/4169E1?text=RS-X+Reinvention',
                'sizes'       => ['US8', 'US9', 'US10', 'US11'],
                'colors'      => ['WHT', 'RBL', 'BLK'],
            ],
            [
                'name'        => 'Chuck Taylor All Star',
                'brand'       => 'Converse',
                'category'    => 'Men > Casual',
                'description' => 'The original basketball shoe. The Chuck Taylor All Star has been a cultural icon for over a century — from the court to the street to the stage.',
                'base_price'  => 3495.00,
                'image'       => 'https://placehold.co/600x600/1A1A2E/FFFFFF?text=Chuck+Taylor',
                'sizes'       => ['US6', 'US7', 'US8', 'US9', 'US10', 'US11', 'US12', 'US13'],
                'colors'      => ['BLK', 'WHT', 'RED', 'NVY', 'CRM'],
            ],
            [
                'name'        => 'Old Skool',
                'brand'       => 'Vans',
                'category'    => 'Men > Lifestyle',
                'description' => 'The Vans Old Skool is Vans\' classic skate shoe and the first to bear the iconic side stripe. Built with durable suede and canvas uppers.',
                'base_price'  => 3995.00,
                'image'       => 'https://placehold.co/600x600/1A1A2E/D2B48C?text=Old+Skool',
                'sizes'       => ['US7', 'US8', 'US9', 'US10', 'US11'],
                'colors'      => ['BLK', 'NVY', 'OLV'],
            ],
            [
                'name'        => 'Air Force 1 \'07',
                'brand'       => 'Nike',
                'category'    => 'Women > Casual',
                'description' => 'The radiance lives on in the Nike Air Force 1 \'07. This classic puts a fresh spin on what you know best: stitched overlays, clean finishes and debossed Swoosh.',
                'base_price'  => 5495.00,
                'image'       => 'https://placehold.co/600x600/1A1A2E/E94560?text=Air+Force+1',
                'sizes'       => ['US6', 'US7', 'US8', 'US9', 'US10'],
                'colors'      => ['WHT', 'BLK', 'CRM', 'RBL'],
            ],
            [
                'name'        => 'Samba OG',
                'brand'       => 'Adidas',
                'category'    => 'Women > Lifestyle',
                'description' => 'Born on the soccer pitch, the Samba OG is one of Adidas\' most iconic silhouettes. The clean lines and gum rubber outsole make it perfect for everyday wear.',
                'base_price'  => 5995.00,
                'image'       => 'https://placehold.co/600x600/1A1A2E/D4A853?text=Samba+OG',
                'sizes'       => ['US6', 'US7', 'US8', 'US9'],
                'colors'      => ['WHT', 'BLK', 'CRM', 'GRY'],
            ],
            [
                'name'        => 'Suede Classic XXI',
                'brand'       => 'Puma',
                'category'    => 'Women > Casual',
                'description' => 'The Suede Classic XXI is a refreshed take on the legendary Puma Suede. Premium suede upper, formstrip detailing, and a rubber cupsole.',
                'base_price'  => 4295.00,
                'image'       => 'https://placehold.co/600x600/1A1A2E/800020?text=Suede+Classic',
                'sizes'       => ['US6', 'US7', 'US8', 'US9'],
                'colors'      => ['BRG', 'BLK', 'TAN', 'OLV'],
            ],
            [
                'name'        => '990v6',
                'brand'       => 'New Balance',
                'category'    => 'Women > Running',
                'description' => 'The 990v6 continues the legacy of the iconic 990 series. FuelCell midsole technology and a streamlined silhouette deliver premium performance and style.',
                'base_price'  => 8995.00,
                'image'       => 'https://placehold.co/600x600/1A1A2E/6B7280?text=NB+990v6',
                'sizes'       => ['US6', 'US7', 'US8', 'US9', 'US10'],
                'colors'      => ['GRY', 'NVY', 'BLK'],
            ],
            [
                'name'        => 'Dunk Low Retro',
                'brand'       => 'Nike',
                'category'    => 'Kids > Casual',
                'description' => 'Created for the hardwood but taken to the streets, the Nike Dunk Low Retro returns with crisp overlays, bold color combos, and padded low-cut collars.',
                'base_price'  => 3995.00,
                'image'       => 'https://placehold.co/600x600/1A1A2E/E94560?text=Dunk+Low+Retro',
                'sizes'       => ['US6', 'US7', 'US8'],
                'colors'      => ['WHT', 'BLK', 'RED', 'RBL'],
            ],
            [
                'name'        => 'Sk8-Hi',
                'brand'       => 'Vans',
                'category'    => 'Kids > Casual',
                'description' => 'The Sk8-Hi is the legendary Vans lace-up high top shoe that features sturdy canvas and suede uppers, re-enforced toe caps, and signature rubber waffle outsoles.',
                'base_price'  => 3195.00,
                'image'       => 'https://placehold.co/600x600/1A1A2E/556B2F?text=Sk8-Hi',
                'sizes'       => ['US6', 'US7', 'US8'],
                'colors'      => ['BLK', 'NVY', 'RED'],
            ],
        ];

        foreach ($products as $p) {
            $product = Product::create([
                'brand_id'    => $brands[$p['brand']]->id,
                'category_id' => $categories[$p['category']]->id,
                'name'        => $p['name'],
                'description' => $p['description'],
                'active'      => true,
            ]);

            // Primary image
            ProductImage::create([
                'product_id' => $product->id,
                'image_url'  => $p['image'],
                'sort_order' => 0,
                'is_primary' => true,
            ]);

            // Additional gallery images
            for ($i = 1; $i <= 2; $i++) {
                ProductImage::create([
                    'product_id' => $product->id,
                    'image_url'  => "https://placehold.co/600x600/1A1A2E/8B8B9E?text=" . urlencode($p['name']) . "+View+{$i}",
                    'sort_order' => $i,
                    'is_primary' => false,
                ]);
            }

            // Create variant matrix (every size × every color)
            foreach ($p['sizes'] as $sizeCode) {
                foreach ($p['colors'] as $colorCode) {
                    $size  = $sizes[$sizeCode];
                    $color = $colors[$colorCode];

                    // SKU: BRAND-PRODUCT-COLOR-SIZE  e.g. NIKE-AIRMAX-BLK-US10
                    $brandCode = strtoupper(substr(str_replace(' ', '', $p['brand']), 0, 4));
                    $prodCode  = strtoupper(substr(preg_replace('/[^A-Za-z0-9]/', '', $p['name']), 0, 6));
                    $sku       = "{$brandCode}-{$prodCode}-{$colorCode}-{$sizeCode}";

                    // Slight price variation by color
                    $priceMultiplier = match ($colorCode) {
                        'BLK', 'WHT' => 1.0,
                        'RED', 'RBL' => 1.05,
                        default      => 1.02,
                    };

                    $variant = ProductVariant::create([
                        'product_id' => $product->id,
                        'size_id'    => $size->id,
                        'color_id'   => $color->id,
                        'sku'        => $sku,
                        'price'      => round($p['base_price'] * $priceMultiplier, 2),
                        'active'     => true,
                    ]);

                    // Initial inventory (random stock 5–50)
                    $stockQty = rand(5, 50);
                    Inventory::create([
                        'variant_id' => $variant->id,
                        'stock_qty'  => $stockQty,
                    ]);

                    // Record the initial stock movement
                    InventoryMovement::create([
                        'variant_id'         => $variant->id,
                        'qty_change'         => $stockQty,
                        'movement_type'      => 'IN',
                        'reason'             => 'Initial stock load',
                        'created_by_user_id' => null, // system
                    ]);
                }
            }
        }
    }
}
