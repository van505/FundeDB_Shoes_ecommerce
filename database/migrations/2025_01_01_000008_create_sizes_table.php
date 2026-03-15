<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('sizes', function (Blueprint $table) {
            $table->id();
            $table->string('label');      // e.g. "US 9", "EU 42"
            $table->string('code')->unique(); // e.g. "US9", "EU42"
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('sizes');
    }
};
