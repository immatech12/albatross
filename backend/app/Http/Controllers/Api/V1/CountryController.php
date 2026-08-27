<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Country;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CountryController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Country::published()
            ->with(['heroMedia', 'continent'])
            ->withCount(['places', 'stories', 'videos']);

        if ($request->has('continent')) {
            $query->whereHas('continent', fn ($q) => $q->where('slug', $request->continent));
        }

        if ($request->boolean('featured')) {
            $query->where('is_featured', true);
        }

        $countries = $query->orderBy('name')->get()
            ->map(fn ($c) => $this->formatCountry($c));

        return response()->json(['data' => $countries]);
    }

    public function show(string $slug): JsonResponse
    {
        $country = Country::published()
            ->where('slug', $slug)
            ->with(['heroMedia', 'continent'])
            ->withCount(['places', 'stories', 'videos'])
            ->firstOrFail();

        return response()->json(['data' => $this->formatCountry($country, true)]);
    }

    public function places(string $slug): JsonResponse
    {
        $country = Country::published()->where('slug', $slug)->firstOrFail();

        $places = $country->places()->published()
            ->with('heroMedia')
            ->orderBy('sort_order')
            ->orderBy('name')
            ->get()
            ->map(fn ($p) => [
                'id' => $p->id,
                'name' => $p->name,
                'slug' => $p->slug,
                'short_description' => $p->short_description,
                'hero_image' => $p->heroMedia?->url,
                'is_featured' => $p->is_featured,
                'sort_order' => $p->sort_order,
            ]);

        return response()->json(['data' => $places]);
    }

    public function stories(string $slug): JsonResponse
    {
        $country = Country::published()->where('slug', $slug)->firstOrFail();

        $stories = $country->stories()->published()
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

    public function videos(string $slug): JsonResponse
    {
        $country = Country::published()->where('slug', $slug)->firstOrFail();

        $videos = $country->videos()->published()
            ->with('category')
            ->orderByDesc('published_at')
            ->paginate(12);

        return response()->json([
            'data' => $videos->items(),
            'meta' => [
                'current_page' => $videos->currentPage(),
                'last_page' => $videos->lastPage(),
                'total' => $videos->total(),
            ],
        ]);
    }

    private function formatCountry(Country $c, bool $full = false): array
    {
        $data = [
            'id' => $c->id,
            'name' => $c->name,
            'slug' => $c->slug,
            'short_description' => $c->short_description,
            'continent' => ['name' => $c->continent?->name, 'slug' => $c->continent?->slug],
            'hero_image' => $c->heroMedia?->url,
            'hero_image_alt' => $c->heroMedia?->alt_text,
            'capital' => $c->capital,
            'currency' => $c->currency,
            'currency_code' => $c->currency_code,
            'languages' => $c->languages ?? [],
            'is_featured' => $c->is_featured,
            'latitude' => $c->latitude,
            'longitude' => $c->longitude,
            'places_count' => $c->places_count ?? null,
            'stories_count' => $c->stories_count ?? null,
            'videos_count' => $c->videos_count ?? null,
        ];

        if ($full) {
            $data['description'] = $c->description;
            $data['history'] = $c->history;
            $data['culture'] = $c->culture;
            $data['food'] = $c->food;
            $data['climate'] = $c->climate;
            $data['best_time_to_visit'] = $c->best_time_to_visit;
            $data['travel_info'] = $c->travel_info;
            $data['population'] = $c->population;
            $data['area_km2'] = $c->area_km2;
            $data['meta_title'] = $c->meta_title;
            $data['meta_description'] = $c->meta_description;
        }

        return $data;
    }
}
