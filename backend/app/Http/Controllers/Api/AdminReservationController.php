<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\AdminReservationResource;
use App\Models\Reservation;
use App\Services\ReservationService;
use Illuminate\Http\Request;

class AdminReservationController extends Controller
{
    public function __construct(private ReservationService $reservations) {}

    public function index(Request $request)
    {
        $this->reservations->expireStale();

        $f = $request->validate([
            'status'     => ['nullable', 'in:pending_payment,confirmed,cancelled,expired,completed'],
            'vehicle_id' => ['nullable', 'integer'],
            'user_id'    => ['nullable', 'integer'],
            'search'     => ['nullable', 'string', 'max:100'],
            'date_from'  => ['nullable', 'date_format:Y-m-d'],
            'date_to'    => ['nullable', 'date_format:Y-m-d', 'after_or_equal:date_from'],
            'per_page'   => ['nullable', 'integer', 'min:1', 'max:100'],
        ]);

        $list = Reservation::with(['user', 'vehicle', 'payments'])
            ->when($f['status'] ?? null,     fn ($q, $v) => $q->where('status', $v))
            ->when($f['vehicle_id'] ?? null, fn ($q, $v) => $q->where('vehicle_id', $v))
            ->when($f['user_id'] ?? null,    fn ($q, $v) => $q->where('user_id', $v))
            ->when($f['date_from'] ?? null,  fn ($q, $v) => $q->where('start_date', '>=', $v))
            ->when($f['date_to'] ?? null,    fn ($q, $v) => $q->where('start_date', '<=', $v))
            ->when($f['search'] ?? null, fn ($q, $s) => $q->where(function ($w) use ($s) {
                $w->where('reference', 'like', "%{$s}%")
                  ->orWhereHas('user', fn ($u) => $u
                      ->where('name', 'like', "%{$s}%")
                      ->orWhere('email', 'like', "%{$s}%")
                      ->orWhere('phone', 'like', "%{$s}%"));
            }))
            ->latest()
            ->paginate($f['per_page'] ?? 15);


        return AdminReservationResource::collection($list);
    }


    public function show(Reservation $reservation)
    {
        $this->reservations->expireStale();

        return new AdminReservationResource(
            $reservation->fresh()->load(['user', 'vehicle', 'payments'])
        );
    }
}
