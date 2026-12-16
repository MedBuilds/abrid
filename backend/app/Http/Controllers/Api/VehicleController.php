<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreVehicleRequest;
use App\Http\Requests\UpdateVehicleRequest;
use App\Http\Resources\VehicleResource;
use App\Models\Vehicle;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class VehicleController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $vehicles = Vehicle::with(['category', 'images', 'approvedReviews'])
            ->where('status', 'available')
            ->when($request->category, fn ($q, $slug) =>
                $q->whereHas('category', fn ($c) => $c->where('slug', $slug)))
            ->when($request->search, fn ($q, $s) =>
                $q->where(fn ($w) => $w->where('name', 'like', "%{$s}%")
                                       ->orWhere('brand', 'like', "%{$s}%")))
            ->when($request->min_price, fn ($q, $v) => $q->where('price_per_day', '>=', $v))
            ->when($request->max_price, fn ($q, $v) => $q->where('price_per_day', '<=', $v))
            ->when($request->seats, fn ($q, $v) => $q->where('seats', '>=', $v))
            ->when($request->transmission, fn ($q, $v) => $q->where('transmission', $v))
            ->when($request->fuel_type, fn ($q, $v) => $q->where('fuel_type', $v))
            ->when($request->has('is_hero'), fn ($q) => $q->where('is_hero', $request->boolean('is_hero')))
            ->when($request->has('is_popular'), fn ($q) => $q->where('is_popular', $request->boolean('is_popular')))
            ->latest()
            ->paginate(min((int) $request->input('per_page', 12), 50));

        return VehicleResource::collection($vehicles);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreVehicleRequest $request)
    {
        $vehicle = Vehicle::create($request->validated());

        return (new VehicleResource($vehicle->load('category')))
            ->response()->setStatusCode(201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Vehicle $vehicle)
    {
        abort_if($vehicle->status !== 'available', 404);

        return new VehicleResource($vehicle->load(['category', 'images', 'approvedReviews']));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateVehicleRequest $request, Vehicle $vehicle)
    {
        $vehicle->update($request->validated());

        return new VehicleResource($vehicle->load(['category', 'images', 'approvedReviews']));
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Vehicle $vehicle)
    {
        if($vehicle->reservations()->exists()){
            return response()->json(['message' => 'A vehicle with reservations cannot be deleted. Change her status to hidden instead.'], 409);
        }

        $path = $vehicle->images()->pluck('image_path')->all();

        $vehicle->delete(); 

        Storage::disk('public')->delete($path);
    
        return response()->json(['message' => 'The vehicle has been deleted']);
    }
}
