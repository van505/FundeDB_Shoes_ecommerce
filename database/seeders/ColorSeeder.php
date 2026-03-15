<?php

namespace Database\Seeders;

use App\Models\Color;
use Illuminate\Database\Seeder;

class ColorSeeder extends Seeder
{
    public function run(): void
    {
        $colors = [
            ['name' => 'Black',       'hex_code' => '#000000', 'code' => 'BLK'],
            ['name' => 'White',       'hex_code' => '#FFFFFF', 'code' => 'WHT'],
            ['name' => 'Red',         'hex_code' => '#DC2626', 'code' => 'RED'],
            ['name' => 'Navy Blue',   'hex_code' => '#1E3A5F', 'code' => 'NVY'],
            ['name' => 'Grey',        'hex_code' => '#6B7280', 'code' => 'GRY'],
            ['name' => 'Olive Green', 'hex_code' => '#556B2F', 'code' => 'OLV'],
            ['name' => 'Tan',         'hex_code' => '#D2B48C', 'code' => 'TAN'],
            ['name' => 'Royal Blue',  'hex_code' => '#4169E1', 'code' => 'RBL'],
            ['name' => 'Burgundy',    'hex_code' => '#800020', 'code' => 'BRG'],
            ['name' => 'Cream',       'hex_code' => '#FFFDD0', 'code' => 'CRM'],
        ];

        foreach ($colors as $color) {
            Color::firstOrCreate(['code' => $color['code']], $color);
        }
    }
}
