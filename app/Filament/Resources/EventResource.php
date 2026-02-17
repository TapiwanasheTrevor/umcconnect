<?php

namespace App\Filament\Resources;

use App\Filament\Resources\EventResource\Pages;
use App\Filament\Resources\EventResource\RelationManagers;
use App\Models\Event;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\SoftDeletingScope;

class EventResource extends Resource
{
    protected static ?string $model = Event::class;

    protected static ?string $navigationIcon = 'heroicon-o-calendar-days';

    protected static ?string $navigationGroup = 'Events';

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\TextInput::make('organizer_id')
                    ->required()
                    ->numeric(),
                Forms\Components\TextInput::make('title')
                    ->required(),
                Forms\Components\Textarea::make('description')
                    ->required()
                    ->columnSpanFull(),
                Forms\Components\TextInput::make('category')
                    ->required(),
                Forms\Components\DateTimePicker::make('start_date')
                    ->required(),
                Forms\Components\DateTimePicker::make('end_date')
                    ->required(),
                Forms\Components\TextInput::make('timezone')
                    ->required(),
                Forms\Components\Toggle::make('is_online')
                    ->required(),
                Forms\Components\TextInput::make('meeting_link'),
                Forms\Components\TextInput::make('venue_name'),
                Forms\Components\Textarea::make('venue_address')
                    ->columnSpanFull(),
                Forms\Components\TextInput::make('location_lat')
                    ->numeric(),
                Forms\Components\TextInput::make('location_lng')
                    ->numeric(),
                Forms\Components\Toggle::make('requires_registration')
                    ->required(),
                Forms\Components\TextInput::make('max_attendees')
                    ->numeric(),
                Forms\Components\DateTimePicker::make('registration_deadline'),
                Forms\Components\TextInput::make('registration_fee')
                    ->required()
                    ->numeric()
                    ->default(0),
                Forms\Components\Toggle::make('allows_vendors')
                    ->required(),
                Forms\Components\DateTimePicker::make('vendor_application_deadline'),
                Forms\Components\TextInput::make('vendor_booth_fee')
                    ->numeric(),
                Forms\Components\TextInput::make('max_vendor_booths')
                    ->numeric(),
                Forms\Components\FileUpload::make('banner_image')
                    ->image(),
                Forms\Components\Textarea::make('images')
                    ->columnSpanFull(),
                Forms\Components\TextInput::make('conference_id')
                    ->numeric(),
                Forms\Components\TextInput::make('district_id')
                    ->numeric(),
                Forms\Components\TextInput::make('circuit_id')
                    ->numeric(),
                Forms\Components\TextInput::make('society_id')
                    ->numeric(),
                Forms\Components\TextInput::make('visibility')
                    ->required(),
                Forms\Components\TextInput::make('status')
                    ->required(),
                Forms\Components\Toggle::make('is_featured')
                    ->required(),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('organizer_id')
                    ->numeric()
                    ->sortable(),
                Tables\Columns\TextColumn::make('title')
                    ->searchable(),
                Tables\Columns\TextColumn::make('category')
                    ->searchable(),
                Tables\Columns\TextColumn::make('start_date')
                    ->dateTime()
                    ->sortable(),
                Tables\Columns\TextColumn::make('end_date')
                    ->dateTime()
                    ->sortable(),
                Tables\Columns\TextColumn::make('timezone')
                    ->searchable(),
                Tables\Columns\IconColumn::make('is_online')
                    ->boolean(),
                Tables\Columns\TextColumn::make('meeting_link')
                    ->searchable(),
                Tables\Columns\TextColumn::make('venue_name')
                    ->searchable(),
                Tables\Columns\TextColumn::make('location_lat')
                    ->numeric()
                    ->sortable(),
                Tables\Columns\TextColumn::make('location_lng')
                    ->numeric()
                    ->sortable(),
                Tables\Columns\IconColumn::make('requires_registration')
                    ->boolean(),
                Tables\Columns\TextColumn::make('max_attendees')
                    ->numeric()
                    ->sortable(),
                Tables\Columns\TextColumn::make('registration_deadline')
                    ->dateTime()
                    ->sortable(),
                Tables\Columns\TextColumn::make('registration_fee')
                    ->numeric()
                    ->sortable(),
                Tables\Columns\IconColumn::make('allows_vendors')
                    ->boolean(),
                Tables\Columns\TextColumn::make('vendor_application_deadline')
                    ->dateTime()
                    ->sortable(),
                Tables\Columns\TextColumn::make('vendor_booth_fee')
                    ->numeric()
                    ->sortable(),
                Tables\Columns\TextColumn::make('max_vendor_booths')
                    ->numeric()
                    ->sortable(),
                Tables\Columns\ImageColumn::make('banner_image'),
                Tables\Columns\TextColumn::make('conference_id')
                    ->numeric()
                    ->sortable(),
                Tables\Columns\TextColumn::make('district_id')
                    ->numeric()
                    ->sortable(),
                Tables\Columns\TextColumn::make('circuit_id')
                    ->numeric()
                    ->sortable(),
                Tables\Columns\TextColumn::make('society_id')
                    ->numeric()
                    ->sortable(),
                Tables\Columns\TextColumn::make('visibility')
                    ->searchable(),
                Tables\Columns\TextColumn::make('status')
                    ->searchable(),
                Tables\Columns\IconColumn::make('is_featured')
                    ->boolean(),
                Tables\Columns\TextColumn::make('created_at')
                    ->dateTime()
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
                Tables\Columns\TextColumn::make('updated_at')
                    ->dateTime()
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
            ])
            ->filters([
                //
            ])
            ->actions([
                Tables\Actions\EditAction::make(),
            ])
            ->bulkActions([
                Tables\Actions\BulkActionGroup::make([
                    Tables\Actions\DeleteBulkAction::make(),
                ]),
            ]);
    }

    public static function getRelations(): array
    {
        return [
            //
        ];
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListEvents::route('/'),
            'create' => Pages\CreateEvent::route('/create'),
            'edit' => Pages\EditEvent::route('/{record}/edit'),
        ];
    }
}
