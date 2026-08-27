<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Advertisement;
use App\Models\AdImpression;
use App\Models\AdClick;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class AdController extends Controller
{
    public function forPlacement(Request $request, string $placement): JsonResponse
    {
        $validPlacements = ['banner', 'sidebar', 'inline', 'footer'];

        if (!in_array($placement, $validPlacements)) {
            return response()->json(['data' => null]);
        }

        $ad = Advertisement::where('placement', $placement)
            ->where('is_active', true)
            ->whereHas('campaign', function ($q) {
                $q->where('status', 'active')
                  ->where(fn ($q) => $q->whereNull('starts_at')->orWhere('starts_at', '<=', now()))
                  ->where(fn ($q) => $q->whereNull('ends_at')->orWhere('ends_at', '>=', now()));
            })
            ->inRandomOrder()
            ->first();

        if (!$ad) {
            return response()->json(['data' => null]);
        }

        return response()->json([
            'data' => [
                'id' => $ad->id,
                'title' => $ad->title,
                'image_url' => $ad->image_url,
                'destination_url' => $ad->destination_url,
                'placement' => $ad->placement,
            ],
        ]);
    }

    public function trackImpression(Request $request, int $id): JsonResponse
    {
        $ad = Advertisement::find($id);

        if (!$ad) {
            return response()->json(['success' => false], 404);
        }

        AdImpression::create([
            'advertisement_id' => $id,
            'ip_hash' => hash('sha256', $request->ip()),
            'user_agent' => $request->userAgent(),
            'page_url' => $request->input('page_url'),
            'country_code' => null, // Can add GeoIP later
        ]);

        $ad->increment('total_impressions');

        return response()->json(['success' => true]);
    }

    public function trackClick(Request $request, int $id): JsonResponse
    {
        $ad = Advertisement::find($id);

        if (!$ad) {
            return response()->json(['success' => false], 404);
        }

        AdClick::create([
            'advertisement_id' => $id,
            'ip_hash' => hash('sha256', $request->ip()),
            'user_agent' => $request->userAgent(),
            'page_url' => $request->input('page_url'),
        ]);

        $ad->increment('total_clicks');

        return response()->json([
            'success' => true,
            'destination_url' => $ad->destination_url,
        ]);
    }
}
