<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasManyThrough;

class Advertiser extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'contact_name',
        'email',
        'phone',
        'website',
        'notes',
    ];

    public function campaigns(): HasMany
    {
        return $this->hasMany(AdCampaign::class);
    }

    public function advertisements(): HasManyThrough
    {
        return $this->hasManyThrough(Advertisement::class, AdCampaign::class);
    }
}
