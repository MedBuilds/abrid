<?php

namespace App\Services;

use App\Models\Reservation;
use App\Models\User;
use App\Models\Vehicle;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class ReservationService
{
    public const HOLD_MINUTES = 15;

    public function __construct(private PricingService $pricing, private AvailabilityService $availability)
    {

    }

    public function create(User $user, array $data)
    {
        $this->expireStale();

        return DB::transaction(function () use ($user, $data){

            $vehicle = Vehicle::whereKey($data['vehicle_id'])->lockForUpdate()->firstOrFail();

            abort_if($vehicle->status !== 'available', 409, 'This vehicle is not available.');
            abort_unless(
                $this->availability->isAvailable($vehicle->id, $data['start_date'], $data['end_date']),
                409,
                'This vehicle is already reserved for the selected dates.'
            );

            $price = $this->pricing->calculate($vehicle, $data['start_date'], $data['end_date']);

            return Reservation::create([
                'reference'              => 'RES-' . now()->format('ymd') . '-' . strtoupper(Str::random(5)),
                'user_id'                => $user->id,
                'vehicle_id'             => $vehicle->id,
                'start_date'             => $data['start_date'],
                'end_date'               => $data['end_date'],
                'days'                   => $price['days'],
                'price_per_day_snapshot' => $price['price_per_day'],
                'total_price'            => $price['total_price'],
                'status'                 => 'pending_payment',
                'expires_at'             => now()->addMinutes(self::HOLD_MINUTES),
            ]);
        });
    }


    public function cancel(Reservation $reservation)
    {
        $canCancel = $reservation->status === 'pending_payment' || ($reservation->status === 'confirmed' && $reservation->start_date->isFuture());

        abort_unless($canCancel, 409, 'This reservation cannot be cancelled.');
        $reservation->update(['status' => 'cancelled']);

        return $reservation;
    }

    public function expireStale(): int
    {
        return Reservation::where('status', 'pending_payment')
            ->where('expires_at', '<', now())
            ->update(['status' => 'expired']);
    }

    public function completeFinished(): int
    {
        return Reservation::where('status', 'confirmed')
            ->whereDate('end_date', '<', today())
            ->update(['status' => 'completed']);
    }

}
