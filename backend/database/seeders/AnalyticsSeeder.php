<?php

namespace Database\Seeders;

use App\Models\PageView;
use App\Models\Country;
use App\Models\Place;
use App\Models\Story;
use Illuminate\Database\Seeder;
use Illuminate\Support\Carbon;

class AnalyticsSeeder extends Seeder
{
    public function run(): void
    {
        // Clear previous test page views
        PageView::truncate();

        $devices = ['desktop', 'desktop', 'desktop', 'mobile', 'mobile', 'tablet'];
        $browsers = ['Chrome', 'Safari', 'Firefox', 'Edge'];
        $referrers = [
            'https://www.google.com',
            'https://www.google.com',
            'https://duckduckgo.com',
            'https://twitter.com',
            'https://instagram.com',
            null, // Direct
            null, // Direct
        ];

        $paths = [
            ['path' => '/', 'title' => 'ALBATROSS — Journal of Global Discovery', 'type' => 'home', 'id' => null],
            ['path' => '/destinations', 'title' => 'Destinations & Regional Atlases', 'type' => 'destinations', 'id' => null],
            ['path' => '/destinations/europe/croatia', 'title' => 'Croatia — Adriatic Chronicle', 'type' => 'country', 'id' => 1],
            ['path' => '/destinations/europe/croatia/dubrovnik', 'title' => 'Dubrovnik — Stone Sentinel', 'type' => 'place', 'id' => 1],
            ['path' => '/destinations/europe/switzerland', 'title' => 'Switzerland — Alpine Heritage', 'type' => 'country', 'id' => 2],
            ['path' => '/destinations/asia/japan', 'title' => 'Japan — Ancient Kyoto & Shinto Lore', 'type' => 'country', 'id' => 3],
            ['path' => '/destinations/africa/egypt', 'title' => 'Egypt — Nile Valley Chronicles', 'type' => 'country', 'id' => 4],
            ['path' => '/stories/walking-the-stone-sentinel-the-untold-story-of-dubrovniks-city-walls', 'title' => 'Walking the Stone Sentinel', 'type' => 'story', 'id' => 1],
            ['path' => '/stories/salt-fire-and-stone-the-culinary-soul-of-the-dalmatian-coast', 'title' => 'Salt, Fire, and Stone', 'type' => 'story', 'id' => 2],
            ['path' => '/videos', 'title' => 'Curated Travel Films & Cinema', 'type' => 'videos', 'id' => null],
        ];

        $records = [];
        $now = Carbon::now();

        // 1. Generate daily data for the past 30 days (50-200 views per day)
        for ($daysAgo = 30; $daysAgo >= 0; $daysAgo--) {
            $date = $now->copy()->subDays($daysAgo);
            $viewsCount = rand(45, 140) + ($daysAgo === 0 ? rand(20, 40) : 0);

            for ($i = 0; $i < $viewsCount; $i++) {
                $p = $paths[array_rand($paths)];
                $dev = $devices[array_rand($devices)];
                $time = $date->copy()->setTime(rand(0, 23), rand(0, 59), rand(0, 59));

                $records[] = [
                    'url' => 'http://localhost:3000' . $p['path'],
                    'path' => $p['path'],
                    'page_title' => $p['title'],
                    'entity_type' => $p['type'],
                    'entity_id' => $p['id'],
                    'session_id' => bin2hex(random_bytes(8)),
                    'ip_hash' => hash('sha256', 'ip_' . rand(1, 150)),
                    'device_type' => $dev,
                    'browser' => $browsers[array_rand($browsers)],
                    'platform' => $dev === 'desktop' ? 'Windows' : 'iOS',
                    'country_code' => ['US', 'GB', 'DE', 'FR', 'HR', 'JP', 'CA', 'AU'][rand(0, 7)],
                    'referrer' => $referrers[array_rand($referrers)],
                    'duration_seconds' => rand(15, 340),
                    'created_at' => $time,
                    'updated_at' => $time,
                ];

                if (count($records) >= 500) {
                    PageView::insert($records);
                    $records = [];
                }
            }
        }

        // 2. Generate monthly historical data for the past 12 months (300-800 views per month)
        for ($monthsAgo = 11; $monthsAgo >= 1; $monthsAgo--) {
            $monthDate = $now->copy()->subMonths($monthsAgo);
            $viewsCount = rand(350, 750);

            for ($i = 0; $i < $viewsCount; $i++) {
                $p = $paths[array_rand($paths)];
                $dev = $devices[array_rand($devices)];
                $time = $monthDate->copy()->setDay(rand(1, 28))->setTime(rand(0, 23), rand(0, 59), rand(0, 59));

                $records[] = [
                    'url' => 'http://localhost:3000' . $p['path'],
                    'path' => $p['path'],
                    'page_title' => $p['title'],
                    'entity_type' => $p['type'],
                    'entity_id' => $p['id'],
                    'session_id' => bin2hex(random_bytes(8)),
                    'ip_hash' => hash('sha256', 'ip_' . rand(1, 300)),
                    'device_type' => $dev,
                    'browser' => $browsers[array_rand($browsers)],
                    'platform' => $dev === 'desktop' ? 'Windows' : 'iOS',
                    'country_code' => ['US', 'GB', 'DE', 'FR', 'HR', 'JP', 'CA', 'AU'][rand(0, 7)],
                    'referrer' => $referrers[array_rand($referrers)],
                    'duration_seconds' => rand(15, 340),
                    'created_at' => $time,
                    'updated_at' => $time,
                ];

                if (count($records) >= 500) {
                    PageView::insert($records);
                    $records = [];
                }
            }
        }

        if (!empty($records)) {
            PageView::insert($records);
        }
    }
}
