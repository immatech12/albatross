<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Continent;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ContinentController extends Controller
{
    public function index(): JsonResponse
    {
        $continents = Continent::published()
            ->with(['heroMedia'])
            ->withCount(['countries'])
            ->orderBy('name')
            ->get()
            ->map(fn ($c) => $this->formatContinent($c));

        return response()->json(['data' => $continents]);
    }

    public function show(string $slug): JsonResponse
    {
        $continent = Continent::published()
            ->where('slug', $slug)
            ->with(['heroMedia'])
            ->withCount(['countries', 'stories', 'videos'])
            ->firstOrFail();

        return response()->json(['data' => $this->formatContinent($continent, true)]);
    }

    public function countries(string $slug): JsonResponse
    {
        $continent = Continent::published()->where('slug', $slug)->firstOrFail();

        $countries = $continent->countries()
            ->published()
            ->with('heroMedia')
            ->orderBy('name')
            ->get()
            ->map(fn ($c) => [
                'id' => $c->id,
                'name' => $c->name,
                'slug' => $c->slug,
                'short_description' => $c->short_description,
                'capital' => $c->capital,
                'hero_image' => $c->heroMedia?->url,
                'is_featured' => $c->is_featured,
            ]);

        return response()->json(['data' => $countries]);
    }

    private function formatContinent(Continent $c, bool $full = false): array
    {
        $data = [
            'id' => $c->id,
            'name' => $c->name,
            'slug' => $c->slug,
            'short_description' => $c->short_description,
            'hero_image' => $c->heroMedia?->url,
            'hero_image_alt' => $c->heroMedia?->alt_text,
            'latitude' => $c->latitude,
            'longitude' => $c->longitude,
            'is_featured' => $c->is_featured,
            'countries_count' => $c->countries_count ?? null,
        ];

        if ($full) {
            $data['description'] = $c->description;
            $data['meta_title'] = $c->meta_title;
            $data['meta_description'] = $c->meta_description;
            $data['stories_count'] = $c->stories_count ?? null;
            $data['videos_count'] = $c->videos_count ?? null;
        }

        return $data;
    }
}
