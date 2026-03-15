<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class ShippingMethod extends Model
{
    public $timestamps = false;

    protected $fillable = ['name', 'carrier', 'base_cost', 'active'];

    protected function casts(): array
    {
        return [
            'base_cost' => 'decimal:2',
            'active'    => 'boolean',
        ];
    }

    public function shipments(): HasMany
    {
        return $this->hasMany(Shipment::class);
    }
}
