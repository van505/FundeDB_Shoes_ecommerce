<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        // Root categories
        $men   = Category::firstOrCreate(['name' => 'Men',   'parent_category_id' => null], ['description' => 'Men\'s footwear collection']);
        $women = Category::firstOrCreate(['name' => 'Women', 'parent_category_id' => null], ['description' => 'Women\'s footwear collection']);
        $kids  = Category::firstOrCreate(['name' => 'Kids',  'parent_category_id' => null], ['description' => 'Kids\' footwear collection']);

        // Subcategories for Men
        $subs = ['Running', 'Casual', 'Formal', 'Sports', 'Lifestyle'];
        foreach ($subs as $sub) {
            Category::firstOrCreate(
                ['name' => $sub, 'parent_category_id' => $men->id],
                ['description' => "Men's {$sub} shoes"]
            );
        }

        // Subcategories for Women
        foreach ($subs as $sub) {
            Category::firstOrCreate(
                ['name' => $sub, 'parent_category_id' => $women->id],
                ['description' => "Women's {$sub} shoes"]
            );
        }

        // Subcategories for Kids
        $kidSubs = ['Running', 'Casual', 'Sports'];
        foreach ($kidSubs as $sub) {
            Category::firstOrCreate(
                ['name' => $sub, 'parent_category_id' => $kids->id],
                ['description' => "Kids' {$sub} shoes"]
            );
        }
    }
}
