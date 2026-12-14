<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Payment extends Model
{
    protected $fillable = ['reservation_id', 'amount', 'method', 'status', 'transaction_reference', 'paid_at'];

    public function reservation()
    {
        return $this->belongsTo(Reservation::class);
    }

    protected function casts(): array
    {
        return [
            'paid_at' => 'datetime',
        ];
    }
}
