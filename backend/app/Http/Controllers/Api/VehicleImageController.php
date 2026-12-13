<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreVehicleImageRequest;
use App\Http\Resources\VehicleResource;
use App\Models\Vehicle;
use App\Models\VehicleImage;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

class VehicleImageController extends Controller
{
    public function store(StoreVehicleImageRequest $request, Vehicle $vehicle)
    {
        $hasPrimary = $vehicle->images()->where('is_primary', true)->exists();

        foreach ($request->file('images') as $file) {
            $path = $file->store('vehicles', 'public');

            $vehicle->images()->create([
                'image_path' => $path,
                'is_primary' => ! $hasPrimary,
            ]);

            $hasPrimary = true;
        }

        return (new VehicleResource($vehicle->load(['category', 'images'])))
            ->response()->setStatusCode(201);
    }

    public function setPrimary(VehicleImage $image)
    {
        DB::transaction(function () use ($image){
            VehicleImage::where('vehicle_id', $image->vehicle_id)
                ->update(['is_primary' => false]);

            $image->update(['is_primary' => true]);
        });

        return new VehicleResource(
            $image->vehicle->load(['category', 'images'])
        );

    }


    public function destroy(VehicleImage $image)
    {
        $vehicle    = $image->vehicle;
        $wasPrimary = $image->is_primary;

        Storage::disk('public')->delete($image->image_path);
        $image->delete();

        if ($wasPrimary) {
            $vehicle->images()->first()?->update(['is_primary' => true]);
        }

        return response()->json(['message' => 'Image deleted']);
    }
}
