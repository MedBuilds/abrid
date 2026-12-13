<?php

namespace App\Services;

use App\Models\Vehicle;
use Carbon\Carbon;

class PricingService
{
    /**
     * Create a new class instance.
     */
    public function calculate(Vehicle $vehicle, string $start, string $end)
    {
        $startDate = Carbon::parse($start)->startOfDay();
        $endDate = Carbon::parse($end)->startOfDay();

        $days = (int) $startDate->diffInDays($endDate, true);
        $pricePerDay = (float) $vehicle->price_per_day;

        return [
            'days'          => $days,
            'price_per_day' => $pricePerDay,
            'total_price'   => round($days * $pricePerDay, 2),
        ];
    }
}
