<?php

namespace Database\Seeders;

use App\Models\PaymentMethod;
use Illuminate\Database\Seeder;

class PaymentMethodSeeder extends Seeder
{
    public function run(): void
    {
        $methods = [
            ['name' => 'Card',   'provider' => 'Stripe',  'active' => true],
            ['name' => 'COD',    'provider' => null,       'active' => true],
            ['name' => 'Wallet', 'provider' => 'GCash',   'active' => true],
        ];

        foreach ($methods as $method) {
            PaymentMethod::firstOrCreate(['name' => $method['name']], $method);
        }
    }
}
