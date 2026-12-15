<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Vehicle extends Model
{
    protected $fillable = ['category_id', 'name', 'brand', 'model', 'description', 'price_per_day', 'seats', 'transmission', 'fuel_type', 'top_speed_kmh', 'acceleration_0_100', 'status', 'is_hero', 'is_popular'];

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function images()
    {
        return $this->hasMany(VehicleImage::class);
    }

    public function reservations()
    {
        return $this->hasMany(Reservation::class);
    }

    public function reviews()
    {
        return $this->hasMany(Review::class);
    }

    protected function casts(): array
    {
        return [
            'is_hero'    => 'boolean',
            'is_popular' => 'boolean',
        ];
    }

    public function approvedReviews()
    {
        return $this->hasMany(Review::class)->where('status', 'approved');
    }


}
