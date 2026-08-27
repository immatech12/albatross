<?php

namespace App\Filament\Widgets;

use App\Models\PageView;
use Filament\Tables;
use Filament\Tables\Table;
use Filament\Widgets\TableWidget as BaseWidget;
use Illuminate\Support\Facades\DB;

class PopularContentWidget extends BaseWidget
{
    protected static ?string $heading = 'Most Read Destinations & Journal Dispatches';
    protected static ?int $sort = 4;
    protected int | string | array $columnSpan = 2;

    public function table(Table $table): Table
    {
        return $table
            ->query(
                PageView::query()
                    ->select('path', 'page_title', 'entity_type', DB::raw('count(*) as total_views'), DB::raw('avg(duration_seconds) as avg_duration'))
                    ->whereNotNull('page_title')
                    ->groupBy('path', 'page_title', 'entity_type')
                    ->orderByDesc('total_views')
                    ->limit(10)
            )
            ->columns([
                Tables\Columns\TextColumn::make('page_title')
                    ->label('Destination / Dispatch Title')
                    ->weight('bold')
                    ->limit(45)
                    ->searchable(),
                Tables\Columns\BadgeColumn::make('entity_type')
                    ->label('Type')
                    ->colors([
                        'primary' => 'country',
                        'success' => 'place',
                        'warning' => 'story',
                        'info' => 'videos',
                        'gray' => 'home',
                    ]),
                Tables\Columns\TextColumn::make('total_views')
                    ->label('Total Readers')
                    ->badge()
                    ->color('primary')
                    ->sortable(),
                Tables\Columns\TextColumn::make('avg_duration')
                    ->label('Avg. Read Time')
                    ->formatStateUsing(fn ($state) => round($state) . 's'),
            ])
            ->paginated(false);
    }
}
