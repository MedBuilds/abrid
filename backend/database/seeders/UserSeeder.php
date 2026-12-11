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
        $email    = config('admin.email');
        $password = config('admin.password');

        if (! $email || ! $password) {
            $this->command->warn('ADMIN_EMAIL and ADMIN_PASSWORD Not found');
            return;
        }

        $admin = User::firstOrNew(['email' => $email]);
        $admin->forceFill([
            'name'     => config('admin.name'),
            'password' => $password,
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
