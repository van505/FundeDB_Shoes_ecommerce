<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('product_variants', function (Blueprint $table) {
            $table->id();
            $table->foreignId('product_id')->constrained()->cascadeOnDelete();
            $table->foreignId('size_id')->constrained()->restrictOnDelete();
            $table->foreignId('color_id')->constrained()->restrictOnDelete();
            $table->string('sku')->unique();
            $table->decimal('price', 10, 2);
            $table->boolean('active')->default(true);

            // Prevent duplicate variant definitions
            $table->unique(['product_id', 'size_id', 'color_id'], 'unique_product_size_color');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('product_variants');
    }
};
