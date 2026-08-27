<?php

namespace App\Filament\Widgets;

use App\Models\PageView;
use App\Models\Story;
use Filament\Widgets\StatsOverviewWidget as BaseWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;

class UserMetricsOverviewWidget extends BaseWidget
{
    protected static ?int $sort = 1;

    protected function getStats(): array
    {
        $todayViews = PageView::today()->count();
        $yesterdayViews = PageView::whereDate('created_at', today()->subDay())->count();
        $viewsDiff = $yesterdayViews > 0 ? round((($todayViews - $yesterdayViews) / $yesterdayViews) * 100, 1) : 0;

        $uniqueToday = PageView::today()->distinct('ip_hash')->count('ip_hash');
        $uniqueMonth = PageView::thisMonth()->distinct('ip_hash')->count('ip_hash');

        $totalViews = PageView::count();
        $avgDuration = round(PageView::avg('duration_seconds') ?? 0);
        $avgMinutes = floor($avgDuration / 60);
        $avgSeconds = $avgDuration % 60;

        return [
            Stat::make('Today\'s Visitors', number_format($uniqueToday))
                ->description("{$todayViews} total page impressions")
                ->descriptionIcon($viewsDiff >= 0 ? 'heroicon-m-arrow-trending-up' : 'heroicon-m-arrow-trending-down')
                ->color($viewsDiff >= 0 ? 'success' : 'danger')
                ->chart([24, 32, 45, 55, 48, 62, $uniqueToday]),

            Stat::make('Monthly Active Readers', number_format($uniqueMonth))
                ->description('Unique readers this month')
                ->descriptionIcon('heroicon-m-user-group')
                ->color('primary'),

            Stat::make('Total Lifetime Views', number_format($totalViews))
                ->description('Across countries, places & essays')
                ->descriptionIcon('heroicon-m-eye')
                ->color('info'),

            Stat::make('Avg. Reading Duration', "{$avgMinutes}m {$avgSeconds}s")
                ->description('High editorial engagement')
                ->descriptionIcon('heroicon-m-clock')
                ->color('success'),
        ];
    }
}
