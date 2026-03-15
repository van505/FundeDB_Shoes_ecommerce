<?php

namespace Database\Seeders;

use App\Models\Size;
use Illuminate\Database\Seeder;

class SizeSeeder extends Seeder
{
    public function run(): void
    {
        $sizes = [
            ['label' => 'US 6',  'code' => 'US6'],
            ['label' => 'US 7',  'code' => 'US7'],
            ['label' => 'US 8',  'code' => 'US8'],
            ['label' => 'US 9',  'code' => 'US9'],
            ['label' => 'US 10', 'code' => 'US10'],
            ['label' => 'US 11', 'code' => 'US11'],
            ['label' => 'US 12', 'code' => 'US12'],
            ['label' => 'US 13', 'code' => 'US13'],
            ['label' => 'US 14', 'code' => 'US14'],
        ];

        foreach ($sizes as $size) {
            Size::firstOrCreate(['code' => $size['code']], $size);
        }
    }
}
