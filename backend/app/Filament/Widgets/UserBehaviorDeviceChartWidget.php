<?php

namespace App\Filament\Widgets;

use App\Models\PageView;
use Filament\Widgets\ChartWidget;
use Illuminate\Support\Facades\DB;

class UserBehaviorDeviceChartWidget extends ChartWidget
{
    protected static ?string $heading = 'User Behavior & Device Telemetry';
    protected static ?int $sort = 3;
    protected int | string | array $columnSpan = 1;

    protected function getData(): array
    {
        $devices = PageView::select('device_type', DB::raw('count(*) as count'))
            ->groupBy('device_type')
            ->pluck('count', 'device_type')
            ->toArray();

        $desktop = $devices['desktop'] ?? 0;
        $mobile = $devices['mobile'] ?? 0;
        $tablet = $devices['tablet'] ?? 0;

        return [
            'datasets' => [
                [
                    'label' => 'Devices',
                    'data' => [$desktop, $mobile, $tablet],
                    'backgroundColor' => [
                        '#087F7B', // Teal (Desktop)
                        '#C5A880', // Gold/Sand (Mobile)
                        '#0D0D0D', // Ink (Tablet)
                    ],
                ],
            ],
            'labels' => ['Desktop', 'Mobile Phone', 'Tablet / iPad'],
        ];
    }

    protected function getType(): string
    {
        return 'doughnut';
    }
}
