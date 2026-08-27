<?php

namespace App\Filament\Resources;

use App\Filament\Resources\VideoResource\Pages;
use App\Models\Video;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;

class VideoResource extends Resource
{
    protected static ?string $model = Video::class;
    protected static ?string $navigationIcon = 'heroicon-o-play-circle';
    protected static ?string $navigationGroup = 'Editorial';
    protected static ?int $navigationSort = 60;

    public static function form(Form $form): Form
    {
        return $form->schema([
            Forms\Components\Section::make('Video Identity')->schema([
                Forms\Components\TextInput::make('title')->required()->columnSpanFull()
                    ->live(onBlur: true)
                    ->afterStateUpdated(fn ($state, Forms\Set $set) =>
                        $set('slug', \Illuminate\Support\Str::slug($state))),
                Forms\Components\TextInput::make('slug')->required()->unique(ignoreRecord: true)->columnSpanFull(),
                Forms\Components\TextInput::make('youtube_video_id')->required()->label('YouTube Video ID')
                    ->helperText('e.g. dQw4w9WgXcQ (from youtube.com/watch?v=dQw4w9WgXcQ)'),
                Forms\Components\TextInput::make('creator')->label('Creator / Channel'),
                Forms\Components\TextInput::make('duration_seconds')->numeric()->label('Duration (seconds)'),
                Forms\Components\Select::make('status')
                    ->options(['draft' => 'Draft', 'published' => 'Published'])->required(),
                Forms\Components\Toggle::make('is_featured')->label('Featured'),
                Forms\Components\DateTimePicker::make('published_at')->label('Publish Date'),
            ])->columns(2),

            Forms\Components\Section::make('Geographic Tags')->schema([
                Forms\Components\Select::make('continent_id')
                    ->relationship('continent', 'name')->searchable()->preload(),
                Forms\Components\Select::make('country_id')
                    ->relationship('country', 'name')->searchable()->preload(),
                Forms\Components\Select::make('place_id')
                    ->relationship('place', 'name')->searchable()->preload(),
                Forms\Components\Select::make('category_id')
                    ->relationship('category', 'name')->searchable()->preload(),
            ])->columns(2),

            Forms\Components\Section::make('Content')->schema([
                Forms\Components\Textarea::make('description')->rows(4)->columnSpanFull(),
                Forms\Components\TextInput::make('thumbnail_url')->label('Custom Thumbnail URL')->url()->columnSpanFull(),
            ]),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\ImageColumn::make('thumbnail_url')->label('')->width(80)->height(45)
                    ->extraImgAttributes(['style' => 'object-fit:cover']),
                Tables\Columns\TextColumn::make('title')->searchable()->sortable()->limit(55)->weight('bold'),
                Tables\Columns\TextColumn::make('youtube_video_id')->label('YouTube ID')->copyable(),
                Tables\Columns\TextColumn::make('country.name')->badge()->color('gray'),
                Tables\Columns\IconColumn::make('is_featured')->boolean()->label('Featured'),
                Tables\Columns\BadgeColumn::make('status')
                    ->colors(['warning' => 'draft', 'success' => 'published']),
                Tables\Columns\TextColumn::make('published_at')->date()->sortable(),
            ])
            ->filters([
                Tables\Filters\SelectFilter::make('status')->options(['draft' => 'Draft', 'published' => 'Published']),
                Tables\Filters\SelectFilter::make('country')->relationship('country', 'name'),
            ])
            ->defaultSort('published_at', 'desc')
            ->actions([Tables\Actions\EditAction::make()])
            ->bulkActions([Tables\Actions\BulkActionGroup::make([Tables\Actions\DeleteBulkAction::make()])]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListVideos::route('/'),
            'create' => Pages\CreateVideo::route('/create'),
            'edit' => Pages\EditVideo::route('/{record}/edit'),
        ];
    }
}
