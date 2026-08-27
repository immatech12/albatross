<?php

namespace App\Filament\Resources;

use App\Filament\Resources\StoryResource\Pages;
use App\Models\Story;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;

class StoryResource extends Resource
{
    protected static ?string $model = Story::class;
    protected static ?string $navigationIcon = 'heroicon-o-document-text';
    protected static ?string $navigationGroup = 'Editorial';
    protected static ?int $navigationSort = 50;

    public static function form(Form $form): Form
    {
        return $form->schema([
            Forms\Components\Section::make('Story Identity')->schema([
                Forms\Components\TextInput::make('title')->required()->columnSpanFull()
                    ->live(onBlur: true)
                    ->afterStateUpdated(fn ($state, Forms\Set $set) =>
                        $set('slug', \Illuminate\Support\Str::slug($state))),
                Forms\Components\TextInput::make('slug')->required()->unique(ignoreRecord: true)->columnSpanFull(),
                Forms\Components\Select::make('status')
                    ->options(['draft' => 'Draft', 'published' => 'Published'])->required(),
                Forms\Components\Toggle::make('is_featured')->label('Featured'),
                Forms\Components\DateTimePicker::make('published_at')->label('Publish Date'),
                Forms\Components\TextInput::make('read_time_minutes')->numeric()->label('Read Time (min)'),
            ])->columns(2),

            Forms\Components\Section::make('Media & Author')->schema([
                Forms\Components\Select::make('hero_media_id')
                    ->label('Hero Image')
                    ->relationship('heroMedia', 'filename')
                    ->searchable()->preload()->columnSpanFull(),
                Forms\Components\Select::make('author_id')
                    ->label('Author')
                    ->relationship('author', 'name')
                    ->searchable()->preload(),
                Forms\Components\Select::make('category_id')
                    ->relationship('category', 'name')
                    ->searchable()->preload(),
            ])->columns(2),

            Forms\Components\Section::make('Geographic Tags')->schema([
                Forms\Components\Select::make('continent_id')
                    ->relationship('continent', 'name')->searchable()->preload(),
                Forms\Components\Select::make('country_id')
                    ->relationship('country', 'name')->searchable()->preload(),
                Forms\Components\Select::make('place_id')
                    ->relationship('place', 'name')->searchable()->preload(),
            ])->columns(3),

            Forms\Components\Section::make('Content')->schema([
                Forms\Components\Textarea::make('excerpt')->rows(3)->columnSpanFull(),
                Forms\Components\RichEditor::make('content')->required()->columnSpanFull()
                    ->toolbarButtons([
                        'bold', 'italic', 'underline', 'strike',
                        'h2', 'h3', 'bulletList', 'orderedList',
                        'link', 'blockquote', 'codeBlock',
                    ]),
            ]),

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
                Tables\Columns\TextColumn::make('title')->searchable()->sortable()->limit(55)->weight('bold'),
                Tables\Columns\TextColumn::make('category.name')->badge()->color('primary'),
                Tables\Columns\TextColumn::make('country.name')->badge()->color('gray'),
                Tables\Columns\IconColumn::make('is_featured')->boolean()->label('Featured'),
                Tables\Columns\BadgeColumn::make('status')
                    ->colors(['warning' => 'draft', 'success' => 'published']),
                Tables\Columns\TextColumn::make('published_at')->date()->sortable(),
            ])
            ->filters([
                Tables\Filters\SelectFilter::make('status')->options(['draft' => 'Draft', 'published' => 'Published']),
                Tables\Filters\SelectFilter::make('category')->relationship('category', 'name'),
                Tables\Filters\SelectFilter::make('country')->relationship('country', 'name'),
                Tables\Filters\TernaryFilter::make('is_featured')->label('Featured'),
            ])
            ->defaultSort('published_at', 'desc')
            ->actions([Tables\Actions\EditAction::make()])
            ->bulkActions([Tables\Actions\BulkActionGroup::make([Tables\Actions\DeleteBulkAction::make()])]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListStories::route('/'),
            'create' => Pages\CreateStory::route('/create'),
            'edit' => Pages\EditStory::route('/{record}/edit'),
        ];
    }
}
