<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('categories', function (Blueprint $table) {
            $table->id();
            $table->foreignId('parent_category_id')->nullable()->constrained('categories')->nullOnDelete();
            $table->string('name');
            $table->text('description')->nullable();

            // Unique name per parent (allows same name under different parents)
            $table->unique(['parent_category_id', 'name'], 'unique_category_name_per_parent');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('categories');
    }
};
