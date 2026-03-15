<?php

namespace Database\Seeders;

use App\Models\Brand;
use Illuminate\Database\Seeder;

class BrandSeeder extends Seeder
{
    public function run(): void
    {
        $brands = [
            ['name' => 'Nike',         'description' => 'Just Do It – global leader in athletic footwear and innovation.'],
            ['name' => 'Adidas',       'description' => 'Impossible Is Nothing – German sportswear giant and three-stripe icon.'],
            ['name' => 'New Balance',  'description' => 'Fearlessly Independent – premium running and lifestyle shoes since 1906.'],
            ['name' => 'Puma',         'description' => 'Forever Faster – merging sport, style, and street culture.'],
            ['name' => 'Converse',     'description' => 'Classic All Stars – timeless sneakers with cultural heritage.'],
            ['name' => 'Vans',         'description' => 'Off The Wall – skateboarding roots with a creative edge.'],
        ];

        foreach ($brands as $brand) {
            Brand::firstOrCreate(['name' => $brand['name']], $brand);
        }
    }
}
