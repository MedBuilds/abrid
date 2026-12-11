<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $admin = User::firstOrNew(['email' => 'admin@abrid.test']);
        $admin->forceFill([
            'name'     => 'Admin',
            'phone'    => '0600000000',
            'password' => 'admin2006',
            'role'     => 'admin',
        ])->save();

        $user = User::firstOrNew(['email' => 'user@abrid.test']);
        $user->forceFill([
            'name'     => 'Test User',
            'phone'    => '0611111111',
            'password' => 'password',
            'role'     => 'user',
        ])->save();
    }
}
