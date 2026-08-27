<?php

namespace App\Filament\Resources;

use App\Filament\Resources\CountryResource\Pages;
use App\Models\Country;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;

class CountryResource extends Resource
{
    protected static ?string $model = Country::class;
    protected static ?string $navigationIcon = 'heroicon-o-flag';
    protected static ?string $navigationGroup = 'Destinations';
    protected static ?int $navigationSort = 20;

    public static function form(Form $form): Form
    {
        return $form->schema([
            Forms\Components\Section::make('Identity')->schema([
                Forms\Components\TextInput::make('name')->required()->live(onBlur: true)
                    ->afterStateUpdated(fn ($state, Forms\Set $set) =>
                        $set('slug', \Illuminate\Support\Str::slug($state))),
                Forms\Components\TextInput::make('slug')->required()->unique(ignoreRecord: true),
                Forms\Components\Select::make('continent_id')->relationship('continent', 'name')
                    ->required()->searchable()->preload(),
                Forms\Components\Select::make('status')
                    ->options(['draft' => 'Draft', 'published' => 'Published'])->required(),
                Forms\Components\Toggle::make('is_featured')->label('Featured'),
            ])->columns(2),

            Forms\Components\Section::make('Hero Image')->schema([
                Forms\Components\Select::make('hero_media_id')
                    ->label('Hero Image')
                    ->relationship('heroMedia', 'filename')
                    ->searchable()->preload()->columnSpanFull(),
            ]),

            Forms\Components\Section::make('Overview')->schema([
                Forms\Components\TextInput::make('capital')->label('Capital City'),
                Forms\Components\TextInput::make('currency'),
                Forms\Components\TextInput::make('currency_code')->label('Currency Code')->maxLength(10),
                Forms\Components\TextInput::make('population')->numeric(),
                Forms\Components\TextInput::make('area_km2')->label('Area (km²)')->numeric(),
                Forms\Components\TagsInput::make('languages')->columnSpanFull(),
            ])->columns(3),

            Forms\Components\Section::make('Description')->schema([
                Forms\Components\Textarea::make('short_description')->rows(2)->columnSpanFull(),
                Forms\Components\RichEditor::make('description')->columnSpanFull()
                    ->toolbarButtons(['bold', 'italic', 'h2', 'h3', 'bulletList', 'orderedList', 'link', 'blockquote']),
            ]),

            Forms\Components\Section::make('Deep Content')->schema([
                Forms\Components\RichEditor::make('history')->columnSpanFull()
                    ->toolbarButtons(['bold', 'italic', 'h2', 'h3', 'bulletList', 'orderedList', 'link', 'blockquote']),
                Forms\Components\RichEditor::make('culture')->columnSpanFull()
                    ->toolbarButtons(['bold', 'italic', 'h2', 'h3', 'bulletList', 'orderedList', 'link']),
                Forms\Components\RichEditor::make('food')->columnSpanFull()
                    ->toolbarButtons(['bold', 'italic', 'h2', 'h3', 'bulletList', 'orderedList', 'link']),
                Forms\Components\Textarea::make('climate')->rows(2)->columnSpanFull(),
                Forms\Components\RichEditor::make('best_time_to_visit')->columnSpanFull()
                    ->toolbarButtons(['bold', 'italic', 'bulletList']),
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
                Tables\Columns\TextColumn::make('continent.name')->badge()->color('gray'),
                Tables\Columns\TextColumn::make('capital')->searchable(),
                Tables\Columns\IconColumn::make('is_featured')->boolean()->label('Featured'),
                Tables\Columns\BadgeColumn::make('status')
                    ->colors(['warning' => 'draft', 'success' => 'published']),
                Tables\Columns\TextColumn::make('updated_at')->date()->sortable(),
            ])
            ->filters([
                Tables\Filters\SelectFilter::make('continent')->relationship('continent', 'name'),
                Tables\Filters\SelectFilter::make('status')->options(['draft' => 'Draft', 'published' => 'Published']),
                Tables\Filters\TernaryFilter::make('is_featured')->label('Featured'),
            ])
            ->defaultSort('name')
            ->actions([Tables\Actions\EditAction::make()])
            ->bulkActions([Tables\Actions\BulkActionGroup::make([Tables\Actions\DeleteBulkAction::make()])]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListCountries::route('/'),
            'create' => Pages\CreateCountry::route('/create'),
            'edit' => Pages\EditCountry::route('/{record}/edit'),
        ];
    }
}
