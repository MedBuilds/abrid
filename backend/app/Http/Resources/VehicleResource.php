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
        'images'             => $this->whenLoaded('images', fn () => $this->images->map(fn ($i) => [
            'id'         => $i->id,
            'url'        => asset('storage/' . $i->image_path),
            'is_primary' => $i->is_primary,
        ])),
    ];
    }
}
