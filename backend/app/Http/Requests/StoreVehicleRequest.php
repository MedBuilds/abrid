<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class StoreVehicleRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'category_id'        => ['required', 'exists:categories,id'],
            'name'               => ['required', 'string', 'max:255'],
            'brand'              => ['nullable', 'string', 'max:255'],
            'model'              => ['nullable', 'string', 'max:255'],
            'description'        => ['nullable', 'string'],
            'price_per_day'      => ['required', 'numeric', 'min:0'],
            'seats'              => ['nullable', 'integer', 'min:1', 'max:60'],
            'transmission'       => ['nullable', 'in:manual,automatic'],
            'fuel_type'          => ['nullable', 'in:petrol,diesel,electric,hybrid'],
            'top_speed_kmh'      => ['nullable', 'integer', 'min:1'],
            'acceleration_0_100' => ['nullable', 'numeric', 'min:0'],
            'status'             => ['nullable', 'in:available,hidden'],
        ];
    }
}
