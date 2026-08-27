<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Story;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class StoryController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Story::published()
            ->with(['heroMedia', 'category', 'country', 'place', 'author']);

        if ($request->has('category')) {
            $query->whereHas('category', fn ($q) => $q->where('slug', $request->category));
        }
        if ($request->has('country')) {
            $query->whereHas('country', fn ($q) => $q->where('slug', $request->country));
        }
        if ($request->has('continent')) {
            $query->whereHas('continent', fn ($q) => $q->where('slug', $request->continent));
        }
        if ($request->boolean('featured')) {
            $query->where('is_featured', true);
        }

        $stories = $query->orderByDesc('published_at')
            ->paginate($request->integer('per_page', 12));

        return response()->json([
            'data' => collect($stories->items())->map(fn ($s) => $this->formatStory($s)),
            'meta' => [
                'current_page' => $stories->currentPage(),
                'last_page' => $stories->lastPage(),
                'per_page' => $stories->perPage(),
                'total' => $stories->total(),
            ],
        ]);
    }

    public function show(string $slug): JsonResponse
    {
        $story = Story::published()
            ->where('slug', $slug)
            ->with(['heroMedia', 'category', 'country', 'continent', 'place', 'author', 'tags'])
            ->firstOrFail();

        return response()->json(['data' => $this->formatStory($story, true)]);
    }

    private function formatStory(Story $s, bool $full = false): array
    {
        $data = [
            'id' => $s->id,
            'title' => $s->title,
            'slug' => $s->slug,
            'excerpt' => $s->excerpt,
            'hero_image' => $s->heroMedia?->url,
            'hero_image_alt' => $s->heroMedia?->alt_text,
            'hero_image_credit' => $s->heroMedia?->credit,
            'category' => $s->category ? ['name' => $s->category->name, 'slug' => $s->category->slug] : null,
            'country' => $s->country ? ['name' => $s->country->name, 'slug' => $s->country->slug] : null,
            'place' => $s->place ? ['name' => $s->place->name, 'slug' => $s->place->slug] : null,
            'author' => $s->author ? ['name' => $s->author->name] : null,
            'is_featured' => $s->is_featured,
            'read_time_minutes' => $s->read_time_minutes,
            'published_at' => $s->published_at?->toIso8601String(),
        ];

        if ($full) {
            $data['content'] = $s->content;
            $data['tags'] = $s->tags->map(fn ($t) => ['name' => $t->name, 'slug' => $t->slug]);
            $data['continent'] = $s->continent ? ['name' => $s->continent->name, 'slug' => $s->continent->slug] : null;
            $data['meta_title'] = $s->meta_title;
            $data['meta_description'] = $s->meta_description;
        }

        return $data;
    }
}
