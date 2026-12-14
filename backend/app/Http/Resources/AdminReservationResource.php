<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class AdminReservationResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id'             => $this->id,
            'reference'      => $this->reference,
            'status'         => $this->status,
            'start_date'     => $this->start_date->toDateString(),
            'end_date'       => $this->end_date->toDateString(),
            'days'           => $this->days,
            'price_per_day'  => (float) $this->price_per_day_snapshot,
            'total_price'    => (float) $this->total_price,
            'expires_at'     => $this->expires_at?->toIso8601String(),
            'created_at'     => $this->created_at->toIso8601String(),

            'customer' => $this->whenLoaded('user', fn () => [
                'id'    => $this->user->id,
                'name'  => $this->user->name,
                'email' => $this->user->email,
                'phone' => $this->user->phone,
            ]),

            'vehicle' => $this->whenLoaded('vehicle', fn () => [
                'id'    => $this->vehicle->id,
                'name'  => $this->vehicle->name,
                'brand' => $this->vehicle->brand,
                'model' => $this->vehicle->model,
            ]),


            'payment_status' => $this->whenLoaded('payments', fn () => match (true) {
                $this->payments->contains('status', 'paid')   => 'paid',
                $this->payments->contains('status', 'failed') => 'failed',
                default                                       => 'unpaid',
            }),

            'payments' => PaymentResource::collection($this->whenLoaded('payments')),
            ];
    }
}
