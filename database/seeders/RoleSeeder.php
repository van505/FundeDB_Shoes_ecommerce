<?php

namespace Database\Seeders;

use App\Models\Role;
use Illuminate\Database\Seeder;

class RoleSeeder extends Seeder
{
    public function run(): void
    {
        $roles = [
            ['name' => 'Admin',    'description' => 'Full system access – manage products, users, orders, inventory, and coupons.'],
            ['name' => 'Staff',    'description' => 'Manage orders, inventory, and product listings.'],
            ['name' => 'Customer', 'description' => 'Browse products, place orders, write reviews.'],
        ];

        foreach ($roles as $role) {
            Role::firstOrCreate(['name' => $role['name']], $role);
        }
    }
}
