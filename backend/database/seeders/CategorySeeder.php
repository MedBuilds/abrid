<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $categories = [
            ['name' => 'Car',     'slug' => 'car'],
            ['name' => 'Bike',    'slug' => 'bike'],
            ['name' => 'Bicycle', 'slug' => 'bicycle'],
            ['name' => 'Scooter', 'slug' => 'scooter'],
        ];

        foreach ($categories as $category) {
            Category::updateOrCreate(['slug' => $category['slug']], $category);
        }
    }
}
