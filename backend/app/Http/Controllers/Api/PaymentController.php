<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\PayReservationRequest;
use App\Http\Resources\PaymentResource;
use App\Http\Resources\ReservationResource;
use App\Models\Reservation;
use App\Services\PaymentService;
use App\Services\ReservationService;
use Illuminate\Http\Request;

class PaymentController extends Controller
{
    public function __construct(
        private PaymentService $payments,
        private ReservationService $reservations,
    ) {}

    public function store(PayReservationRequest $request, Reservation $reservation)
    {
        $this->reservations->expireStale();

        abort_if($reservation->user_id !== $request->user()->id, 404);

        [$payment, $error] = $this->payments->pay($request->user(), $reservation, $request->validated());

        if ($error !== null) {
            return response()->json([
                'message' => $error,
                'payment' => new PaymentResource($payment),
            ], 402);
        }

        return response()->json([
            'message'     => 'Payment successful.',
            'payment'     => new PaymentResource($payment),
            'reservation' => new ReservationResource(
                $reservation->fresh()->load('vehicle.images', 'payments')
            ),
        ]);


    }
}
