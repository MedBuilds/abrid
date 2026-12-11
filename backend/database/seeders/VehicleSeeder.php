<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Vehicle;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class VehicleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $cat = Category::pluck('id', 'slug');

        $vehicles = [
            ['category_id' => $cat['car'], 'name' => 'Dacia Logan', 'brand' => 'Dacia', 'model' => 'Logan', 'description' => 'Voiture économique adaptée aux familles', 'price_per_day' => 300, 'seats' => 5, 'transmission' => 'manual', 'fuel_type' => 'diesel', 'top_speed_kmh' => 170, 'acceleration_0_100' => 12.5],
            ['category_id' => $cat['car'], 'name' => 'Renault Clio', 'brand' => 'Renault', 'model' => 'Clio', 'description' => 'voiture de ville confortable', 'price_per_day' => 350, 'seats' => 5, 'transmission' => 'automatic', 'fuel_type' => 'petrol', 'top_speed_kmh' => 180, 'acceleration_0_100' => 10.8],

            ['category_id' => $cat['bike'], 'name' => 'Yamaha MT-07', 'brand' => 'Yamaha', 'model' => 'MT-07', 'description' => 'moto de sport', 'price_per_day' => 450, 'seats' => 2, 'transmission' => 'manual', 'fuel_type' => 'petrol', 'top_speed_kmh' => 200, 'acceleration_0_100' => 3.9],


            ['category_id' => $cat['bicycle'], 'name' => 'Mountain Bike', 'brand' => 'Rockrider', 'model' => 'ST 100', 'description' => 'VTT', 'price_per_day' => 60],


            ['category_id' => $cat['scooter'], 'name' => 'Xiaomi Mi Scooter', 'brand' => 'Xiaomi', 'model' => 'Pro 2', 'description' => 'Scooter électrique', 'price_per_day' => 90, 'seats' => 1, 'fuel_type' => 'electric', 'top_speed_kmh' => 25],

        ];

        foreach ($vehicles as $data) {
            Vehicle::updateOrCreate(
                ['name' => $data['name']],
                $data + ['status' => 'available']
            );
        }

    }
}
