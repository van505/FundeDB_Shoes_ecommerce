<?php

namespace Database\Seeders;

use App\Models\Coupon;
use Illuminate\Database\Seeder;

class CouponSeeder extends Seeder
{
    public function run(): void
    {
        $coupons = [
            [
                'code'           => 'WELCOME10',
                'discount_type'  => 'PERCENT',
                'discount_value' => 10.00,
                'start_at'       => now()->subDays(30),
                'end_at'         => now()->addDays(90),
                'usage_limit'    => 100,
                'active'         => true,
            ],
            [
                'code'           => 'SUMMER20',
                'discount_type'  => 'PERCENT',
                'discount_value' => 20.00,
                'start_at'       => now(),
                'end_at'         => now()->addDays(60),
                'usage_limit'    => 50,
                'active'         => true,
            ],
            [
                'code'           => 'FLAT500',
                'discount_type'  => 'FIXED',
                'discount_value' => 500.00,
                'start_at'       => now()->subDays(7),
                'end_at'         => now()->addDays(30),
                'usage_limit'    => null,
                'active'         => true,
            ],
        ];

        foreach ($coupons as $coupon) {
            Coupon::firstOrCreate(['code' => $coupon['code']], $coupon);
        }
    }
}
