<?php

namespace App\Http\Requests;

use App\Models\Vehicle;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class UpdateVehicleRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    public function withValidator($validator): void
    {
        $validator->after(function ($validator) {
        $current = $this->route('vehicle');

        if ($this->boolean('is_hero')
                && Vehicle::where('is_hero', true)->where('id', '!=', $current->id)->count() >= 3) {
                $validator->errors()->add('is_hero', 'Maximum 3 hero vehicles allowed.');
            }
        });
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'category_id'        => ['sometimes', 'exists:categories,id'],
            'name'               => ['sometimes', 'string', 'max:255'],
            'brand'              => ['nullable', 'string', 'max:255'],
            'model'              => ['nullable', 'string', 'max:255'],
            'description'        => ['nullable', 'string'],
            'price_per_day'      => ['sometimes', 'numeric', 'min:0'],
            'seats'              => ['nullable', 'integer', 'min:1', 'max:60'],
            'transmission'       => ['nullable', 'in:manual,automatic'],
            'fuel_type'          => ['nullable', 'in:petrol,diesel,electric,hybrid'],
            'top_speed_kmh'      => ['nullable', 'integer', 'min:1'],
            'acceleration_0_100' => ['nullable', 'numeric', 'min:0'],
            'status'             => ['sometimes', 'in:available,hidden'],
            'is_hero'            => ['sometimes', 'boolean'],
            'is_popular'         => ['sometimes', 'boolean'],
        ];
    }
}
