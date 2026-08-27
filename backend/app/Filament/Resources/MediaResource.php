<?php

namespace App\Filament\Resources;

use App\Filament\Resources\MediaResource\Pages;
use App\Models\Media;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;

class MediaResource extends Resource
{
    protected static ?string $model = Media::class;
    protected static ?string $navigationIcon = 'heroicon-o-photo';
    protected static ?string $navigationGroup = 'Content';
    protected static ?string $navigationLabel = 'Media Library';
    protected static ?int $navigationSort = 90;

    public static function form(Form $form): Form
    {
        return $form->schema([
            Forms\Components\Section::make('File Information')->schema([
                Forms\Components\FileUpload::make('path')
                    ->label('Upload Media')
                    ->image()
                    ->directory('media')
                    ->disk('public')
                    ->imageEditor()
                    ->columnSpanFull(),
                Forms\Components\TextInput::make('url')
                    ->label('External URL (Unsplash, CDN)')
                    ->url()
                    ->columnSpanFull()
                    ->helperText('Use this instead of file upload for external media.'),
            ])->columns(2),

            Forms\Components\Section::make('Metadata')->schema([
                Forms\Components\TextInput::make('alt_text')->label('Alt Text')->columnSpanFull(),
                Forms\Components\TextInput::make('caption')->columnSpanFull(),
                Forms\Components\TextInput::make('credit')->label('Photo Credit'),
                Forms\Components\TextInput::make('license'),
                Forms\Components\TextInput::make('source_url')->label('Source URL')->url()->columnSpanFull(),
            ])->columns(2),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\ImageColumn::make('url')
                    ->label('Preview')
                    ->width(80)->height(60)->extraImgAttributes(['style' => 'object-fit:cover']),
                Tables\Columns\TextColumn::make('filename')->searchable()->sortable()->limit(40),
                Tables\Columns\TextColumn::make('alt_text')->label('Alt Text')->limit(50)->searchable(),
                Tables\Columns\TextColumn::make('credit')->label('Credit')->limit(30),
                Tables\Columns\TextColumn::make('created_at')->date()->sortable(),
            ])
            ->filters([
                Tables\Filters\SelectFilter::make('disk')->options(['local' => 'Local', 'r2' => 'Cloudflare R2']),
            ])
            ->actions([Tables\Actions\EditAction::make()])
            ->bulkActions([Tables\Actions\BulkActionGroup::make([Tables\Actions\DeleteBulkAction::make()])]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListMedia::route('/'),
            'create' => Pages\CreateMedia::route('/create'),
            'edit' => Pages\EditMedia::route('/{record}/edit'),
        ];
    }
}
