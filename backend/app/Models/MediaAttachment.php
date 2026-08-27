<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\MorphTo;

class MediaAttachment extends Model
{
    use HasFactory;

    protected $fillable = [
        'media_id',
        'attachable_id',
        'attachable_type',
        'collection',
        'sort_order',
    ];

    protected $casts = [
        'sort_order' => 'integer',
    ];

    public function media(): BelongsTo
    {
        return $this->belongsTo(Media::class);
    }

    public function attachable(): MorphTo
    {
        return $this->morphTo();
    }
}
