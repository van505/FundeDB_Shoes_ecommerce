<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     *
     * Order matters — seeders are run in dependency order:
     * 1. Lookup tables first (Roles, Sizes, Colors, Brands, Categories, Payment/Shipping methods)
     * 2. Users (depend on Roles)
     * 3. Products (depend on Brands, Categories, Sizes, Colors)
     * 4. Coupons (standalone)
     */
    public function run(): void
    {
        $this->call([
            RoleSeeder::class,
            SizeSeeder::class,
            ColorSeeder::class,
            BrandSeeder::class,
            CategorySeeder::class,
            PaymentMethodSeeder::class,
            ShippingMethodSeeder::class,
            UserSeeder::class,
            ProductSeeder::class,
            CouponSeeder::class,
        ]);
    }
}
