<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\ReviewResource;
use App\Models\Review;
use Illuminate\Http\Request;

class AdminReviewController extends Controller
{
    public function index(Request $request)
    {
        $f = $request->validate([
            'status'     => ['nullable', 'in:approved,hidden'],
            'vehicle_id' => ['nullable', 'integer'],
            'per_page'   => ['nullable', 'integer', 'min:1', 'max:100'],
        ]);

        $list = Review::with('user')
            ->when($f['status'] ?? null,     fn ($q, $v) => $q->where('status', $v))
            ->when($f['vehicle_id'] ?? null, fn ($q, $v) => $q->where('vehicle_id', $v))
            ->latest()
            ->paginate($f['per_page'] ?? 15);

        return ReviewResource::collection($list);
    }

    public function update(Request $request, Review $review)
    {
        $data = $request->validate(['status' => ['required', 'in:approved,hidden']]);

        $review->update($data);

        return new ReviewResource($review->load('user'));
    }

    public function destroy(Review $review)
    {
        $review->delete();
        return response()->json(['message' => 'Review Deleted']);
    }
}
