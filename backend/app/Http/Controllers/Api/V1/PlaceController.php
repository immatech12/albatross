<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Place;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PlaceController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Place::published()
            ->with(['heroMedia', 'country.continent'])
            ->withCount(['stories']);

        if ($request->has('country')) {
            $query->whereHas('country', fn ($q) => $q->where('slug', $request->country));
        }

        if ($request->boolean('featured')) {
            $query->where('is_featured', true);
        }

        $places = $query->orderBy('sort_order')->orderBy('name')->get()
            ->map(fn ($p) => $this->formatPlace($p));

        return response()->json(['data' => $places]);
    }

    public function show(string $slug): JsonResponse
    {
        $place = Place::published()
            ->where('slug', $slug)
            ->with(['heroMedia', 'country.continent'])
            ->withCount(['stories'])
            ->firstOrFail();

        return response()->json(['data' => $this->formatPlace($place, true)]);
    }

    public function stories(string $slug): JsonResponse
    {
        $place = Place::published()->where('slug', $slug)->firstOrFail();

        $stories = $place->stories()->published()
            ->with(['heroMedia', 'category', 'author'])
            ->orderByDesc('published_at')
            ->paginate(12);

        return response()->json([
            'data' => $stories->items(),
            'meta' => [
                'current_page' => $stories->currentPage(),
                'last_page' => $stories->lastPage(),
                'total' => $stories->total(),
            ],
        ]);
    }

    private function formatPlace(Place $p, bool $full = false): array
    {
        $data = [
            'id' => $p->id,
            'name' => $p->name,
            'slug' => $p->slug,
            'short_description' => $p->short_description,
            'hero_image' => $p->heroMedia?->url,
            'hero_image_alt' => $p->heroMedia?->alt_text,
            'country' => ['name' => $p->country?->name, 'slug' => $p->country?->slug],
            'continent' => ['name' => $p->country?->continent?->name, 'slug' => $p->country?->continent?->slug],
            'is_featured' => $p->is_featured,
            'latitude' => $p->latitude,
            'longitude' => $p->longitude,
            'stories_count' => $p->stories_count ?? null,
        ];

        if ($full) {
            $data['description'] = $p->description;
            $data['history'] = $p->history;
            $data['why_visit'] = $p->why_visit;
            $data['what_to_see'] = $p->what_to_see;
            $data['best_time_to_visit'] = $p->best_time_to_visit;
            $data['things_to_experience'] = $p->things_to_experience;
            $data['culture'] = $p->culture;
            $data['food'] = $p->food;
            $data['travel_info'] = $p->travel_info;
            $data['meta_title'] = $p->meta_title;
            $data['meta_description'] = $p->meta_description;
        }

        return $data;
    }
}
