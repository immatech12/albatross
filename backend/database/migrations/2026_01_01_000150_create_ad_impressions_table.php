<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('ad_impressions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('advertisement_id')->constrained('advertisements')->cascadeOnDelete();
            $table->string('ip_hash', 64)->nullable(); // SHA-256 hashed privacy-safe
            $table->string('user_agent_hash', 64)->nullable();
            $table->string('page_url', 500)->nullable();
            $table->timestamp('created_at')->useCurrent();

            $table->index(['advertisement_id', 'created_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('ad_impressions');
    }
};
