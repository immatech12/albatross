<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('page_views', function (Blueprint $table) {
            $table->id();
            $table->string('url', 500);
            $table->string('path', 255)->index();
            $table->string('page_title')->nullable();
            $table->string('entity_type')->nullable()->index(); // country, place, story, video, home
            $table->unsignedBigInteger('entity_id')->nullable()->index();
            $table->string('session_id', 64)->index();
            $table->string('ip_hash', 64)->index();
            $table->string('device_type', 20)->default('desktop')->index(); // desktop, mobile, tablet
            $table->string('browser', 50)->nullable();
            $table->string('platform', 50)->nullable();
            $table->string('country_code', 10)->nullable()->index();
            $table->string('referrer', 500)->nullable();
            $table->integer('duration_seconds')->default(0);
            $table->timestamps();

            $table->index(['created_at', 'entity_type']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('page_views');
    }
};
