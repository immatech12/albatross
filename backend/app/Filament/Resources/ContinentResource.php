<?php

namespace App\Filament\Resources;

use App\Filament\Resources\ContinentResource\Pages;
use App\Models\Continent;
use App\Models\Media;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;

class ContinentResource extends Resource
{
    protected static ?string $model = Continent::class;
    protected static ?string $navigationIcon = 'heroicon-o-globe-alt';
    protected static ?string $navigationGroup = 'Destinations';
    protected static ?int $navigationSort = 10;

    public static function form(Form $form): Form
    {
        return $form->schema([
            Forms\Components\Section::make('Identity')->schema([
                Forms\Components\TextInput::make('name')->required()->live(onBlur: true)
                    ->afterStateUpdated(fn ($state, Forms\Set $set) =>
                        $set('slug', \Illuminate\Support\Str::slug($state))),
                Forms\Components\TextInput::make('slug')->required()->unique(ignoreRecord: true),
                Forms\Components\Select::make('status')
                    ->options(['draft' => 'Draft', 'published' => 'Published'])->required(),
                Forms\Components\Toggle::make('is_featured')->label('Featured on Homepage'),
            ])->columns(2),

            Forms\Components\Section::make('Hero Media')->schema([
                Forms\Components\Select::make('hero_media_id')
                    ->label('Hero Image')
                    ->relationship('heroMedia', 'filename')
                    ->searchable()
                    ->preload()
                    ->columnSpanFull(),
            ]),

            Forms\Components\Section::make('Content')->schema([
                Forms\Components\Textarea::make('short_description')->rows(2)->columnSpanFull(),
                Forms\Components\RichEditor::make('description')->columnSpanFull()
                    ->toolbarButtons(['bold', 'italic', 'h2', 'h3', 'bulletList', 'orderedList', 'link']),
            ]),

            Forms\Components\Section::make('Map Coordinates')->schema([
                Forms\Components\TextInput::make('latitude')->numeric(),
                Forms\Components\TextInput::make('longitude')->numeric(),
            ])->columns(2),

            Forms\Components\Section::make('SEO')->schema([
                Forms\Components\TextInput::make('meta_title')->columnSpanFull(),
                Forms\Components\Textarea::make('meta_description')->rows(2)->columnSpanFull(),
            ]),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\ImageColumn::make('heroMedia.url')->label('')->width(60)->height(45)
                    ->extraImgAttributes(['style' => 'object-fit:cover']),
                Tables\Columns\TextColumn::make('name')->searchable()->sortable()->weight('bold'),
                Tables\Columns\TextColumn::make('countries_count')->label('Countries')
                    ->counts('countries')->badge(),
                Tables\Columns\IconColumn::make('is_featured')->boolean()->label('Featured'),
                Tables\Columns\BadgeColumn::make('status')
                    ->colors(['warning' => 'draft', 'success' => 'published']),
                Tables\Columns\TextColumn::make('updated_at')->date()->sortable(),
            ])
            ->defaultSort('name')
            ->actions([Tables\Actions\EditAction::make()])
            ->bulkActions([Tables\Actions\BulkActionGroup::make([Tables\Actions\DeleteBulkAction::make()])]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListContinents::route('/'),
            'create' => Pages\CreateContinent::route('/create'),
            'edit' => Pages\EditContinent::route('/{record}/edit'),
        ];
    }
}
