<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\PageView;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class TelemetryController extends Controller
{
    public function recordView(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'url' => 'required|string|max:500',
            'path' => 'required|string|max:255',
            'page_title' => 'nullable|string|max:255',
            'entity_type' => 'nullable|string|max:50',
            'entity_id' => 'nullable|integer',
            'session_id' => 'nullable|string|max:64',
            'device_type' => 'nullable|string|max:20',
            'referrer' => 'nullable|string|max:500',
        ]);

        $ip = $request->ip() ?? '127.0.0.1';
        $ipHash = hash('sha256', $ip);
        $userAgent = $request->userAgent() ?? '';

        // Simple device detection
        $deviceType = $validated['device_type'] ?? 'desktop';
        if (preg_match('/(mobile|android|iphone|ipad)/i', $userAgent)) {
            $deviceType = preg_match('/(ipad|tablet)/i', $userAgent) ? 'tablet' : 'mobile';
        }

        PageView::create([
            'url' => $validated['url'],
            'path' => $validated['path'],
            'page_title' => $validated['page_title'] ?? null,
            'entity_type' => $validated['entity_type'] ?? 'general',
            'entity_id' => $validated['entity_id'] ?? null,
            'session_id' => $validated['session_id'] ?? bin2hex(random_bytes(16)),
            'ip_hash' => $ipHash,
            'device_type' => $deviceType,
            'referrer' => $validated['referrer'] ?? null,
            'created_at' => now(),
        ]);

        return response()->json(['success' => true]);
    }
}
