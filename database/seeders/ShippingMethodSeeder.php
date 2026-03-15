<?php

namespace Database\Seeders;

use App\Models\ShippingMethod;
use Illuminate\Database\Seeder;

class ShippingMethodSeeder extends Seeder
{
    public function run(): void
    {
        $methods = [
            ['name' => 'Standard Delivery', 'carrier' => 'J&T Express',  'base_cost' => 80.00,  'active' => true],
            ['name' => 'Express Delivery',  'carrier' => 'Grab Express', 'base_cost' => 150.00, 'active' => true],
            ['name' => 'Overnight Delivery','carrier' => 'LBC Express',  'base_cost' => 250.00, 'active' => true],
        ];

        foreach ($methods as $method) {
            ShippingMethod::firstOrCreate(['name' => $method['name']], $method);
        }
    }
}
