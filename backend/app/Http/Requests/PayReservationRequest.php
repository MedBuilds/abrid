<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Carbon;

class PayReservationRequest extends FormRequest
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
            'card_number' => ['required', 'string', 'regex:/^[\d\s]{13,23}$/'],
            'card_holder' => ['required', 'string', 'max:100'],
            'expiry'      => ['required', 'regex:/^(0[1-9]|1[0-2])\/\d{2}$/'],
            'cvv'         => ['required', 'digits_between:3,4'],
        ];
    }

    public function withValidator($validator)
    {
        $validator->after(function ($validator) {
            if ($validator->errors()->has('expiry')) {
                return;
            }

            [$month, $year] = explode('/', $this->input('expiry'));
            $end = Carbon::createFromDate(2000 + (int) $year, (int) $month, 1)->endOfMonth();

            if ($end->isPast()) {
                $validator->errors()->add('expiry', 'The card has expired.');
            }
        });
    }
}
