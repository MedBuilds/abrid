<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Payment;
use App\Models\Reservation;
use App\Models\User;
use App\Models\Vehicle;
use App\Services\ReservationService;
use Illuminate\Http\Request;

class AdminStatsController extends Controller
{
    public function __invoke(ReservationService $reservations)
    {
        $reservations->expireStale();

        $byStatus = Reservation::selectRaw('status, count(*) as total')
            ->groupBy('status')
            ->pluck('total', 'status');

        $counts = collect(['pending_payment', 'confirmed', 'cancelled', 'expired', 'completed'])
            ->mapWithKeys(fn ($s) => [$s => (int) ($byStatus[$s] ?? 0)]);

        return response()->json([
            'reservations' => [
                'total'     => $counts->sum(),
                'by_status' => $counts,
                'upcoming'  => Reservation::where('status', 'confirmed')
                                    ->whereDate('start_date', '>=', today())->count(),
            ],
            'revenue' => [
                'total'      => (float) Payment::where('status', 'paid')->sum('amount'),
                'this_month' => (float) Payment::where('status', 'paid')
                                    ->whereBetween('paid_at', [now()->startOfMonth(), now()->endOfMonth()])
                                    ->sum('amount'),
            ],
            'vehicles' => [
                'total'     => Vehicle::count(),
                'available' => Vehicle::where('status', 'available')->count(),
                'hidden'    => Vehicle::where('status', 'hidden')->count(),
            ],
            'users' => [
                'total' => User::where('role', 'user')->count(),
            ],
        ]);
    }
}
