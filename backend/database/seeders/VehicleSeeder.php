<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Vehicle;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Storage;

class VehicleSeeder extends Seeder
{
    public function run(): void
    {
        $carId = Category::where('slug', 'car')->value('id');

        $vehicles = [
            ['name' => 'Mercedes', 'brand' => 'Mercedes', 'model' => 'Mercedes', 'description' => 'A comfortable city car for everyday driving.', 'price_per_day' => 1950, 'seats' => 4, 'transmission' => 'automatic', 'fuel_type' => 'petrol', 'top_speed_kmh' => 380, 'acceleration_0_100' => 4.8, 'is_hero' => false, 'is_popular' => false, 'image' => 'mercedes.jpeg'],
            ['name' => 'Audi RS7', 'brand' => 'Audi', 'model' => 'RS7 Sportback', 'description' => 'A luxurious sports sedan with exceptional power and performance.', 'price_per_day' => 1800, 'seats' => 5, 'transmission' => 'automatic', 'fuel_type' => 'petrol', 'top_speed_kmh' => 305, 'acceleration_0_100' => 3.6, 'is_hero' => true, 'is_popular' => true, 'image' => 'audi.jpeg'],
            ['name' => 'Shelby Cobra', 'brand' => 'Shelby', 'model' => 'Cobra 427', 'description' => 'An iconic American classic with timeless design and raw power.', 'price_per_day' => 2500, 'seats' => 2, 'transmission' => 'manual', 'fuel_type' => 'petrol', 'top_speed_kmh' => 265, 'acceleration_0_100' => 4.2, 'is_hero' => true, 'is_popular' => false, 'image' => 'shelby.jpeg'],
            ['name' => 'BMW M4', 'brand' => 'BMW', 'model' => 'M4 Competition', 'description' => 'An elegant sports coupe delivering outstanding performance and precision.', 'price_per_day' => 2100, 'seats' => 4, 'transmission' => 'automatic', 'fuel_type' => 'petrol', 'top_speed_kmh' => 290, 'acceleration_0_100' => 3.5, 'is_hero' => true, 'is_popular' => true, 'image' => 'bmw.jpeg'],
            ['name' => 'Porsche 911', 'brand' => 'Porsche', 'model' => '911 Carrera', 'description' => 'An iconic sports car combining exceptional performance with everyday comfort.', 'price_per_day' => 2300, 'seats' => 4, 'transmission' => 'automatic', 'fuel_type' => 'petrol', 'top_speed_kmh' => 293, 'acceleration_0_100' => 4.1, 'is_hero' => false, 'is_popular' => true, 'image' => 'porsche.jpeg', 'image' => 'porsche.jpeg'],
            ['name' => 'Range Rover Sport', 'brand' => 'Land Rover', 'model' => 'Sport SV', 'description' => 'A premium SUV combining luxury, comfort, and impressive power.', 'price_per_day' => 2200, 'seats' => 5, 'transmission' => 'automatic', 'fuel_type' => 'petrol', 'top_speed_kmh' => 290, 'acceleration_0_100' => 3.8, 'is_hero' => false, 'is_popular' => true, 'image' => 'rangerover.jpeg'],
            ['name' => 'Ford Mustang', 'brand' => 'Ford', 'model' => 'Mustang GT', 'description' => 'An iconic American muscle car with a powerful engine and sporty design.', 'price_per_day' => 1600, 'seats' => 4, 'transmission' => 'manual', 'fuel_type' => 'petrol', 'top_speed_kmh' => 250, 'acceleration_0_100' => 4.4, 'is_hero' => false, 'is_popular' => true, 'image' => 'mustang.jpeg'],
            ['name' => 'Lamborghini Huracan', 'brand' => 'Lamborghini', 'model' => 'Huracan EVO', 'description' => 'An Italian supercar featuring an aggressive design and breathtaking performance.', 'price_per_day' => 4500, 'seats' => 2, 'transmission' => 'automatic', 'fuel_type' => 'petrol', 'top_speed_kmh' => 325, 'acceleration_0_100' => 2.9, 'is_hero' => false, 'is_popular' => true, 'image' => 'lamborghini.jpeg'],
            ['name' => 'Tesla Model S', 'brand' => 'Tesla', 'model' => 'Model S Plaid', 'description' => 'A high-performance electric sedan with incredible acceleration and cutting-edge technology.', 'price_per_day' => 1900, 'seats' => 5, 'transmission' => 'automatic', 'fuel_type' => 'electric', 'top_speed_kmh' => 322, 'acceleration_0_100' => 2.1, 'is_hero' => false, 'is_popular' => false, 'image' => 'tesla.jpeg'],
            ['name' => 'Toyota Supra', 'brand' => 'Toyota', 'model' => 'GR Supra', 'description' => 'A Japanese sports coupe built for dynamic driving and an exhilarating experience.', 'price_per_day' => 1400, 'seats' => 2, 'transmission' => 'automatic', 'fuel_type' => 'petrol', 'top_speed_kmh' => 250, 'acceleration_0_100' => 4.1, 'is_hero' => false, 'is_popular' => false, 'image' => 'supra.jpeg'],
            ['name' => 'Mercedes G63', 'brand' => 'Mercedes', 'model' => 'AMG G63', 'description' => 'A luxury SUV combining rugged capability, bold design, and outstanding performance.', 'price_per_day' => 2800, 'seats' => 5, 'transmission' => 'automatic', 'fuel_type' => 'petrol', 'top_speed_kmh' => 240, 'acceleration_0_100' => 4.5, 'is_hero' => false, 'is_popular' => true, 'image' => 'g63.jpeg'],
        ];

        foreach ($vehicles as $data) {
            $image = $data['image'] ?? null;
            unset($data['image']);

            $vehicle = Vehicle::updateOrCreate(
                ['name' => $data['name']],
                $data + ['category_id' => $carId, 'status' => 'available']
            );

            if ($image) {
                $this->attachImage($vehicle, $image);
            }
        }
    }

    private function attachImage(Vehicle $vehicle, string $file): void
    {
        $source = database_path('seeders/images/' . $file);

        if (! File::exists($source) || $vehicle->images()->exists()) {
            return;
        }

        $path = 'vehicles/' . $file;
        Storage::disk('public')->put($path, File::get($source));

        $vehicle->images()->create(['image_path' => $path, 'is_primary' => true]);
    }
}
