<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class VehicleResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
        'id'                 => $this->id,
        'name'               => $this->name,
        'brand'              => $this->brand,
        'model'              => $this->model,
        'description'        => $this->description,
        'price_per_day'      => (float) $this->price_per_day,
        'seats'              => $this->seats,
        'transmission'       => $this->transmission,
        'fuel_type'          => $this->fuel_type,
        'top_speed_kmh'      => $this->top_speed_kmh,
        'acceleration_0_100' => $this->acceleration_0_100 !== null ? (float) $this->acceleration_0_100 : null,
        'status'             => $this->status,
        'category'           => new CategoryResource($this->whenLoaded('category')),
        'main_image' => $this->whenLoaded('images', function () {
            $main = $this->images->firstWhere('is_primary', true) ?? $this->images->first();
            return $main ? asset('storage/' . $main->image_path) : null;
        }),
        'images'             => $this->whenLoaded('images', fn () => $this->images->map(fn ($i) => [
            'id'         => $i->id,
            'url'        => asset('storage/' . $i->image_path),
            'is_primary' => (bool) $i->is_primary,
        ])),
        'is_hero'    => (bool) $this->is_hero,
        'is_popular' => (bool) $this->is_popular,
        'average_rating' => $this->whenLoaded('approvedReviews', fn () => round((float) $this->approvedReviews->avg('rating'), 1)),
        'reviews_count'  => $this->whenLoaded('approvedReviews', fn () => $this->approvedReviews->count()),
    ];
    }
}
