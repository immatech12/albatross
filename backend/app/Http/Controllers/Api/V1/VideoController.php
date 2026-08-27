<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Video;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class VideoController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Video::published()
            ->with(['category', 'country', 'place']);

        if ($request->has('category')) {
            $query->whereHas('category', fn ($q) => $q->where('slug', $request->category));
        }
        if ($request->has('country')) {
            $query->whereHas('country', fn ($q) => $q->where('slug', $request->country));
        }
        if ($request->boolean('featured')) {
            $query->where('is_featured', true);
        }

        $videos = $query->orderByDesc('published_at')
            ->paginate($request->integer('per_page', 12));

        return response()->json([
            'data' => collect($videos->items())->map(fn ($v) => $this->formatVideo($v)),
            'meta' => [
                'current_page' => $videos->currentPage(),
                'last_page' => $videos->lastPage(),
                'per_page' => $videos->perPage(),
                'total' => $videos->total(),
            ],
        ]);
    }

    public function show(string $slug): JsonResponse
    {
        $video = Video::published()
            ->where('slug', $slug)
            ->with(['category', 'country', 'continent', 'place'])
            ->firstOrFail();

        return response()->json(['data' => $this->formatVideo($video, true)]);
    }

    private function formatVideo(Video $v, bool $full = false): array
    {
        $thumbnail = $v->thumbnail_url
            ?: "https://img.youtube.com/vi/{$v->youtube_video_id}/maxresdefault.jpg";

        $data = [
            'id' => $v->id,
            'title' => $v->title,
            'slug' => $v->slug,
            'youtube_video_id' => $v->youtube_video_id,
            'youtube_embed_url' => "https://www.youtube.com/embed/{$v->youtube_video_id}",
            'thumbnail_url' => $thumbnail,
            'creator' => $v->creator,
            'duration_seconds' => $v->duration_seconds,
            'country' => $v->country ? ['name' => $v->country->name, 'slug' => $v->country->slug] : null,
            'place' => $v->place ? ['name' => $v->place->name, 'slug' => $v->place->slug] : null,
            'category' => $v->category ? ['name' => $v->category->name, 'slug' => $v->category->slug] : null,
            'is_featured' => $v->is_featured,
            'published_at' => $v->published_at?->toIso8601String(),
        ];

        if ($full) {
            $data['description'] = $v->description;
            $data['continent'] = $v->continent ? ['name' => $v->continent->name, 'slug' => $v->continent->slug] : null;
        }

        return $data;
    }
}
