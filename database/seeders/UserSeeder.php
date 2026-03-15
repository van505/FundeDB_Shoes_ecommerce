<?php

namespace Database\Seeders;

use App\Models\Address;
use App\Models\Role;
use App\Models\User;
use App\Models\Wishlist;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        $adminRole    = Role::where('name', 'Admin')->first();
        $staffRole    = Role::where('name', 'Staff')->first();
        $customerRole = Role::where('name', 'Customer')->first();

        // ─── Admin ────────────────────────────────
        $admin = User::firstOrCreate(
            ['email' => 'admin@rarefinds.com'],
            [
                'first_name' => 'Ivan',
                'last_name'  => 'Admin',
                'password'   => Hash::make('password'),
                'phone'      => '+63 912 345 6789',
                'is_active'  => true,
            ]
        );
        $admin->roles()->syncWithoutDetaching([$adminRole->id]);

        Address::firstOrCreate(
            ['user_id' => $admin->id, 'address_type' => 'billing', 'is_default' => true],
            [
                'line1' => '123 Admin Street',
                'city' => 'Makati', 'state' => 'Metro Manila',
                'postal_code' => '1200', 'country' => 'Philippines',
            ]
        );

        // ─── Staff ────────────────────────────────
        $staff = User::firstOrCreate(
            ['email' => 'staff@rarefinds.com'],
            [
                'first_name' => 'Maria',
                'last_name'  => 'Staff',
                'password'   => Hash::make('password'),
                'phone'      => '+63 917 654 3210',
                'is_active'  => true,
            ]
        );
        $staff->roles()->syncWithoutDetaching([$staffRole->id]);

        // ─── Customer ─────────────────────────────
        $customer = User::firstOrCreate(
            ['email' => 'customer@rarefinds.com'],
            [
                'first_name' => 'Juan',
                'last_name'  => 'Dela Cruz',
                'password'   => Hash::make('password'),
                'phone'      => '+63 918 111 2222',
                'is_active'  => true,
            ]
        );
        $customer->roles()->syncWithoutDetaching([$customerRole->id]);

        // Shipping address for customer
        Address::firstOrCreate(
            ['user_id' => $customer->id, 'address_type' => 'shipping', 'is_default' => true],
            [
                'line1' => '456 Customer Lane', 'line2' => 'Unit 7B',
                'city' => 'Quezon City', 'state' => 'Metro Manila',
                'postal_code' => '1100', 'country' => 'Philippines',
            ]
        );

        // Billing address for customer
        Address::firstOrCreate(
            ['user_id' => $customer->id, 'address_type' => 'billing', 'is_default' => true],
            [
                'line1' => '456 Customer Lane', 'line2' => 'Unit 7B',
                'city' => 'Quezon City', 'state' => 'Metro Manila',
                'postal_code' => '1100', 'country' => 'Philippines',
            ]
        );

        // Wishlist for customer
        Wishlist::firstOrCreate(['user_id' => $customer->id]);
    }
}
