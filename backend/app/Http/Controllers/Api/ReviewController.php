<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreReviewRequest;
use App\Http\Resources\ReviewResource;
use App\Models\Reservation;
use App\Models\Review;
use App\Models\Vehicle;
use Illuminate\Http\Request;

class ReviewController extends Controller
{
    public function store(StoreReviewRequest $request, Reservation $reservation)
    {
        abort_if($reservation->user_id !== $request->user()->id, 404);

        abort_unless($reservation->status === 'completed', 409, 'You can only review a completed reservation.');
        abort_if($reservation->review()->exists(), 409, 'This reservation has already been reviewed.');

        $review = Review::create([
            'user_id'        => $request->user()->id,
            'vehicle_id'     => $reservation->vehicle_id,
            'reservation_id' => $reservation->id,
            'rating'         => $request->validated('rating'),
            'comment'        => $request->validated('comment'),
            'status'         => 'approved',
        ]);

        return (new ReviewResource($review->load('user')))
            ->response()->setStatusCode(201);

    }


    public function index(Request $request, Vehicle $vehicle)
    {
        $reviews = $vehicle->approvedReviews()
            ->with('user')
            ->latest()
            ->paginate(min((int) $request->input('per_page', 10), 50));

        return ReviewResource::collection($reviews)->additional([
                'summary' => [
                'average_rating' => round((float) $vehicle->approvedReviews()->avg('rating'), 1),
                'reviews_count'  => $vehicle->approvedReviews()->count(),
            ],
        ]);
    }
}
