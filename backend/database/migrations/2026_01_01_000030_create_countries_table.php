<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('countries', function (Blueprint $table) {
            $table->id();
            $table->foreignId('continent_id')->constrained('continents')->cascadeOnDelete();
            $table->string('name', 150);
            $table->string('slug', 150)->unique();
            $table->text('short_description')->nullable();
            $table->longText('description')->nullable();
            $table->string('capital', 100)->nullable();
            $table->unsignedBigInteger('population')->nullable();
            $table->json('languages')->nullable();
            $table->string('currency', 100)->nullable();
            $table->string('currency_code', 10)->nullable();
            $table->unsignedBigInteger('area_km2')->nullable();
            $table->longText('history')->nullable();
            $table->longText('culture')->nullable();
            $table->longText('food')->nullable();
            $table->longText('climate')->nullable();
            $table->longText('best_time_to_visit')->nullable();
            $table->longText('travel_info')->nullable();
            $table->decimal('latitude', 10, 7)->nullable();
            $table->decimal('longitude', 10, 7)->nullable();
            $table->foreignId('hero_media_id')->nullable()->constrained('media')->nullOnDelete();
            $table->boolean('is_featured')->default(false);
            $table->enum('status', ['draft', 'published'])->default('draft');
            $table->string('meta_title')->nullable();
            $table->text('meta_description')->nullable();
            $table->timestamps();

            $table->index(['continent_id', 'status']);
            $table->index(['status', 'is_featured']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('countries');
    }
};
