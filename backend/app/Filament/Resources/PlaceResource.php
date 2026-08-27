<?php

namespace App\Filament\Resources;

use App\Filament\Resources\PlaceResource\Pages;
use App\Models\Place;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;

class PlaceResource extends Resource
{
    protected static ?string $model = Place::class;
    protected static ?string $navigationIcon = 'heroicon-o-map-pin';
    protected static ?string $navigationGroup = 'Destinations';
    protected static ?int $navigationSort = 30;

    public static function form(Form $form): Form
    {
        return $form->schema([
            Forms\Components\Section::make('Identity')->schema([
                Forms\Components\TextInput::make('name')->required()->live(onBlur: true)
                    ->afterStateUpdated(fn ($state, Forms\Set $set) =>
                        $set('slug', \Illuminate\Support\Str::slug($state))),
                Forms\Components\TextInput::make('slug')->required(),
                Forms\Components\Select::make('country_id')->relationship('country', 'name')
                    ->required()->searchable()->preload(),
                Forms\Components\Select::make('status')
                    ->options(['draft' => 'Draft', 'published' => 'Published'])->required(),
                Forms\Components\Toggle::make('is_featured')->label('Featured'),
                Forms\Components\TextInput::make('sort_order')->numeric()->default(0)->label('Sort Order'),
            ])->columns(2),

            Forms\Components\Section::make('Hero Image')->schema([
                Forms\Components\Select::make('hero_media_id')
                    ->label('Hero Image')
                    ->relationship('heroMedia', 'filename')
                    ->searchable()->preload()->columnSpanFull(),
            ]),

            Forms\Components\Section::make('Description')->schema([
                Forms\Components\Textarea::make('short_description')->rows(2)->columnSpanFull(),
                Forms\Components\RichEditor::make('description')->columnSpanFull()
                    ->toolbarButtons(['bold', 'italic', 'h2', 'h3', 'bulletList', 'orderedList', 'link', 'blockquote']),
            ]),

            Forms\Components\Section::make('Deep Content')->schema([
                Forms\Components\RichEditor::make('history')->columnSpanFull()
                    ->toolbarButtons(['bold', 'italic', 'h2', 'h3', 'bulletList', 'orderedList', 'blockquote']),
                Forms\Components\RichEditor::make('why_visit')->label('Why Visit')->columnSpanFull()
                    ->toolbarButtons(['bold', 'italic', 'h2', 'h3', 'bulletList']),
                Forms\Components\RichEditor::make('what_to_see')->label('What To See')->columnSpanFull()
                    ->toolbarButtons(['bold', 'italic', 'h2', 'h3', 'bulletList', 'orderedList']),
                Forms\Components\RichEditor::make('best_time_to_visit')->columnSpanFull()
                    ->toolbarButtons(['bold', 'italic', 'bulletList']),
                Forms\Components\RichEditor::make('things_to_experience')->label('Things To Experience')->columnSpanFull()
                    ->toolbarButtons(['bold', 'italic', 'bulletList', 'orderedList']),
                Forms\Components\RichEditor::make('culture')->columnSpanFull()
                    ->toolbarButtons(['bold', 'italic', 'h2', 'h3', 'bulletList']),
                Forms\Components\RichEditor::make('food')->columnSpanFull()
                    ->toolbarButtons(['bold', 'italic', 'h2', 'h3', 'bulletList']),
                Forms\Components\RichEditor::make('travel_info')->columnSpanFull()
                    ->toolbarButtons(['bold', 'italic', 'bulletList', 'orderedList']),
            ])->collapsible()->collapsed(),

            Forms\Components\Section::make('Map Coordinates')->schema([
                Forms\Components\TextInput::make('latitude')->numeric(),
                Forms\Components\TextInput::make('longitude')->numeric(),
            ])->columns(2),

            Forms\Components\Section::make('SEO')->schema([
                Forms\Components\TextInput::make('meta_title')->columnSpanFull(),
                Forms\Components\Textarea::make('meta_description')->rows(2)->columnSpanFull(),
            ])->collapsible()->collapsed(),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\ImageColumn::make('heroMedia.url')->label('')->width(60)->height(45)
                    ->extraImgAttributes(['style' => 'object-fit:cover']),
                Tables\Columns\TextColumn::make('name')->searchable()->sortable()->weight('bold'),
                Tables\Columns\TextColumn::make('country.name')->badge()->color('gray'),
                Tables\Columns\IconColumn::make('is_featured')->boolean()->label('Featured'),
                Tables\Columns\TextColumn::make('sort_order')->label('Order')->sortable(),
                Tables\Columns\BadgeColumn::make('status')
                    ->colors(['warning' => 'draft', 'success' => 'published']),
                Tables\Columns\TextColumn::make('updated_at')->date()->sortable(),
            ])
            ->filters([
                Tables\Filters\SelectFilter::make('country')->relationship('country', 'name'),
                Tables\Filters\SelectFilter::make('status')->options(['draft' => 'Draft', 'published' => 'Published']),
            ])
            ->defaultSort('country_id')
            ->reorderable('sort_order')
            ->actions([Tables\Actions\EditAction::make()])
            ->bulkActions([Tables\Actions\BulkActionGroup::make([Tables\Actions\DeleteBulkAction::make()])]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListPlaces::route('/'),
            'create' => Pages\CreatePlace::route('/create'),
            'edit' => Pages\EditPlace::route('/{record}/edit'),
        ];
    }
}
