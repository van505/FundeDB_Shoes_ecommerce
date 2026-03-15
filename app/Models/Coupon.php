<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Coupon extends Model
{
    protected $fillable = [
        'code', 'discount_type', 'discount_value',
        'start_at', 'end_at', 'usage_limit', 'active',
    ];

    protected function casts(): array
    {
        return [
            'discount_value' => 'decimal:2',
            'start_at'       => 'datetime',
            'end_at'         => 'datetime',
            'active'         => 'boolean',
        ];
    }

    public function redemptions(): HasMany
    {
        return $this->hasMany(CouponRedemption::class);
    }

    /**
     * Check if coupon is currently valid.
     */
    public function isValid(): bool
    {
        if (! $this->active) return false;
        if ($this->start_at && now()->lt($this->start_at)) return false;
        if ($this->end_at && now()->gt($this->end_at)) return false;
        if ($this->usage_limit && $this->redemptions()->count() >= $this->usage_limit) return false;

        return true;
    }
}
