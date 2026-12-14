<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class PaymentResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id'                    => $this->id,
            'amount'                => (float) $this->amount,
            'method'                => $this->method,
            'status'                => $this->status,
            'transaction_reference' => $this->transaction_reference,
            'paid_at'               => $this->paid_at?->toIso8601String(),
    ];
    }
}
