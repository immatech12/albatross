<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Continent;
use App\Models\Country;
use App\Models\Place;
use App\Models\Story;
use App\Models\Video;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SearchController extends Controller
{
    public function search(Request $request): JsonResponse
    {
        $query = $request->string('q')->toString();

        if (strlen($query) < 2) {
            return response()->json(['data' => [], 'query' => $query]);
        }

        $results = [];

        // Countries
        $countries = Country::published()
            ->where('name', 'like', "%{$query}%")
            ->orWhere('short_description', 'like', "%{$query}%")
            ->with('heroMedia')
            ->limit(5)->get();

        foreach ($countries as $c) {
            $results[] = [
                'type' => 'country',
                'id' => $c->id,
                'title' => $c->name,
                'excerpt' => $c->short_description,
                'slug' => $c->slug,
                'hero_image' => $c->heroMedia?->url,
            ];
        }

        // Places
        $places = Place::published()
            ->where('name', 'like', "%{$query}%")
            ->orWhere('short_description', 'like', "%{$query}%")
            ->with(['heroMedia', 'country'])
            ->limit(5)->get();

        foreach ($places as $p) {
            $results[] = [
                'type' => 'place',
                'id' => $p->id,
                'title' => $p->name,
                'excerpt' => $p->short_description,
                'slug' => $p->slug,
                'hero_image' => $p->heroMedia?->url,
                'country' => $p->country?->name,
            ];
        }

        // Stories
        $stories = Story::published()
            ->where('title', 'like', "%{$query}%")
            ->orWhere('excerpt', 'like', "%{$query}%")
            ->with(['heroMedia', 'category'])
            ->limit(5)->get();

        foreach ($stories as $s) {
            $results[] = [
                'type' => 'story',
                'id' => $s->id,
                'title' => $s->title,
                'excerpt' => $s->excerpt,
                'slug' => $s->slug,
                'hero_image' => $s->heroMedia?->url,
                'category' => $s->category?->name,
            ];
        }

        // Videos
        $videos = Video::published()
            ->where('title', 'like', "%{$query}%")
            ->orWhere('description', 'like', "%{$query}%")
            ->limit(5)->get();

        foreach ($videos as $v) {
            $results[] = [
                'type' => 'video',
                'id' => $v->id,
                'title' => $v->title,
                'excerpt' => $v->description,
                'slug' => $v->slug,
                'thumbnail' => $v->thumbnail_url
                    ?: "https://img.youtube.com/vi/{$v->youtube_video_id}/maxresdefault.jpg",
            ];
        }

        return response()->json([
            'data' => $results,
            'query' => $query,
            'total' => count($results),
        ]);
    }
}
