<?php

namespace App\Services;

use App\Models\Payment;
use App\Models\Reservation;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class PaymentService
{
    public const SUCCESS_CARD  = '4242424242424242';
    public const DECLINED_CARD = '4000000000000002';


    public function pay(User $user, Reservation $reservation, array $card)
    {
        $number = preg_replace('/\D/', '', $card['card_number']);

        $error = match (true) {
            $number === self::SUCCESS_CARD  => null,
            $number === self::DECLINED_CARD => 'Your card was declined.',
            default                         => 'Invalid card. Use the test card 4242 4242 4242 4242.',
        };

        return DB::transaction(function () use ($user, $reservation, $error) {
            // اقفل الحجز: لا تُنفَّذ دفعتان معاً
            $reservation = Reservation::whereKey($reservation->id)->lockForUpdate()->firstOrFail();

            abort_if($reservation->user_id !== $user->id, 404);
            abort_unless($reservation->status === 'pending_payment', 409, 'This reservation is not awaiting payment.');
            abort_if($reservation->expires_at->isPast(), 409, 'The payment window has expired.');

            $payment = Payment::create([
                'reservation_id'        => $reservation->id,
                'amount'                => $reservation->total_price,
                'method'                => 'card_simulated',
                'status'                => $error === null ? 'paid' : 'failed',
                'transaction_reference' => 'PAY-' . strtoupper(Str::random(10)),
                'paid_at'               => $error === null ? now() : null,
            ]);

            if ($error === null) {
                $reservation->update(['status' => 'confirmed']);
            }

            return [$payment, $error];
        });
    }
}