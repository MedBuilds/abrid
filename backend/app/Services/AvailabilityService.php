<?php

namespace App\Services;

use App\Models\Reservation;

class AvailabilityService
{
    /**
     * Create a new class instance.
     */
    public function isAvailable(int $vehicleId, string $start, string $end)
    {
        $conflict = Reservation::where('vehicle_id', $vehicleId)
            ->where('start_date', '<', $end)
            ->where('end_date', '>', $start)
            ->where(function ($q){
                $q->where('status', 'confirmed')
                    ->orWhere(function ($w) {
                        $w->where('status', 'pending_payment')
                        ->where('expires_at', '>', now());
                  });
            })
            ->exists();

            return ! $conflict;
    }
}
