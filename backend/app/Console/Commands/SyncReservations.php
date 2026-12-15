<?php

namespace App\Console\Commands;

use App\Services\ReservationService;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;

#[Signature('reservations:sync')]
#[Description('Command description')]
class SyncReservations extends Command
{
    protected $signature = 'reservations:sync';

    protected $description = 'Expire unpaid reservations and complete finished ones';

    public function handle(ReservationService $reservations)
    {
        $expired   = $reservations->expireStale();
        $completed = $reservations->completeFinished();

        $this->info("Expired: {$expired} | Completed: {$completed}");

        return self::SUCCESS;
    }
}
