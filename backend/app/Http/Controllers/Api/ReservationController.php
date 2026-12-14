<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreReservationRequest;
use App\Http\Resources\ReservationResource;
use App\Models\Reservation;
use App\Models\Vehicle;
use App\Services\AvailabilityService;
use App\Services\PricingService;
use App\Services\ReservationService;
use Illuminate\Http\Request;

class ReservationController extends Controller
{
    public function __construct(private ReservationService $reservations) {}


    public function index(Request $request)
    {
        $this->reservations->expireStale();

        $list = $request->user()->reservations()
            ->with('vehicle.images', 'payments')
            ->latest()
            ->paginate(10);

        return ReservationResource::collection($list);
    }

    public function store(StoreReservationRequest $request)
    {
        $reservation = $this->reservations->create($request->user(), $request->validated());

        return (new ReservationResource($reservation->load('vehicle.images', 'payments')))
            ->response()->setStatusCode(201);
    }

    public function show(Request $request, Reservation $reservation)
    {
        $this->reservations->expireStale();
        $this->ownOrFail($request, $reservation);

        return new ReservationResource($reservation->fresh()->load('vehicle.images', 'payments'));
    }


    public function quote(Request $request, Vehicle $vehicle, PricingService $pricing, AvailabilityService $availability)
    {
        $data = $request->validate([
            'start_date' => ['required', 'date_format:Y-m-d', 'after_or_equal:today'],
            'end_date'   => ['required', 'date_format:Y-m-d', 'after:start_date'],
        ]);

        $this->reservations->expireStale();

        return response()->json([
            'available' => $vehicle->status === 'available'
                && $availability->isAvailable($vehicle->id, $data['start_date'], $data['end_date']),
            ...$pricing->calculate($vehicle, $data['start_date'], $data['end_date']),
        ]);
    }


    private function ownOrFail(Request $request, Reservation $reservation): void
    {
        abort_if($reservation->user_id !== $request->user()->id, 404);
    }

    public function cancel(Request $request, Reservation $reservation)
    {
        $this->ownOrFail($request, $reservation);

        $reservation = $this->reservations->cancel($reservation);

        return new ReservationResource($reservation->load('vehicle.images', 'payments'));
    }
}
