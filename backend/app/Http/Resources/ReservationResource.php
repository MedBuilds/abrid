<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ReservationResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id'            => $this->id,
            'reference'     => $this->reference,
            'status'        => $this->status,
            'start_date'    => $this->start_date->toDateString(),
            'end_date'      => $this->end_date->toDateString(),
            'days'          => $this->days,
            'price_per_day' => (float) $this->price_per_day_snapshot,
            'total_price'   => (float) $this->total_price,
            'expires_at'    => $this->expires_at?->toIso8601String(),
            'vehicle'       => new VehicleResource($this->whenLoaded('vehicle')),
            'created_at'    => $this->created_at->toIso8601String(),
            'payments' => PaymentResource::collection($this->whenLoaded('payments')),
    ];
    }
}
