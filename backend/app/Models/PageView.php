<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PageView extends Model
{
    use HasFactory;

    protected $fillable = [
        'url',
        'path',
        'page_title',
        'entity_type',
        'entity_id',
        'session_id',
        'ip_hash',
        'device_type',
        'browser',
        'platform',
        'country_code',
        'referrer',
        'duration_seconds',
        'created_at',
    ];

    public $timestamps = true;

    public function scopeToday($query)
    {
        return $query->whereDate('created_at', today());
    }

    public function scopeThisWeek($query)
    {
        return $query->where('created_at', '>=', now()->startOfWeek());
    }

    public function scopeThisMonth($query)
    {
        return $query->where('created_at', '>=', now()->startOfMonth());
    }

    public function scopeThisYear($query)
    {
        return $query->where('created_at', '>=', now()->startOfYear());
    }
}
