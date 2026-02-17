<?php

namespace App\Filament\Resources;

use App\Filament\Resources\BusinessResource\Pages;
use App\Filament\Resources\BusinessResource\RelationManagers;
use App\Models\Business;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\SoftDeletingScope;

class BusinessResource extends Resource
{
    protected static ?string $model = Business::class;

    protected static ?string $navigationIcon = 'heroicon-o-building-storefront';

    protected static ?string $navigationGroup = 'Marketplace';

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\TextInput::make('user_id')
                    ->required()
                    ->numeric(),
                Forms\Components\TextInput::make('name')
                    ->required(),
                Forms\Components\Textarea::make('description')
                    ->required()
                    ->columnSpanFull(),
                Forms\Components\TextInput::make('category')
                    ->required(),
                Forms\Components\TextInput::make('subcategory'),
                Forms\Components\TextInput::make('email')
                    ->email(),
                Forms\Components\TextInput::make('phone')
                    ->tel()
                    ->required(),
                Forms\Components\TextInput::make('whatsapp'),
                Forms\Components\TextInput::make('website'),
                Forms\Components\Textarea::make('address')
                    ->columnSpanFull(),
                Forms\Components\TextInput::make('city'),
                Forms\Components\TextInput::make('location_lat')
                    ->numeric(),
                Forms\Components\TextInput::make('location_lng')
                    ->numeric(),
                Forms\Components\TextInput::make('logo'),
                Forms\Components\Textarea::make('images')
                    ->columnSpanFull(),
                Forms\Components\Textarea::make('operating_hours')
                    ->columnSpanFull(),
                Forms\Components\Toggle::make('accepts_ecocash')
                    ->required(),
                Forms\Components\TextInput::make('ecocash_number'),
                Forms\Components\Toggle::make('accepts_onemoney')
                    ->required(),
                Forms\Components\TextInput::make('onemoney_number'),
                Forms\Components\Toggle::make('accepts_innbucks')
                    ->required(),
                Forms\Components\TextInput::make('innbucks_number'),
                Forms\Components\Toggle::make('accepts_cash')
                    ->required(),
                Forms\Components\Toggle::make('ethics_pledge_signed')
                    ->required(),
                Forms\Components\DateTimePicker::make('ethics_pledge_signed_at'),
                Forms\Components\Toggle::make('is_verified')
                    ->required(),
                Forms\Components\Toggle::make('is_active')
                    ->required(),
                Forms\Components\Toggle::make('featured')
                    ->required(),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('name')
                    ->searchable()
                    ->sortable(),
                Tables\Columns\TextColumn::make('user.first_name')
                    ->label('Owner')
                    ->formatStateUsing(fn ($record) => $record->user->first_name . ' ' . $record->user->last_name)
                    ->searchable()
                    ->sortable(),
                Tables\Columns\TextColumn::make('category')
                    ->searchable()
                    ->sortable()
                    ->badge(),
                Tables\Columns\TextColumn::make('city')
                    ->searchable()
                    ->toggleable(),
                Tables\Columns\IconColumn::make('is_verified')
                    ->boolean()
                    ->sortable()
                    ->label('Verified'),
                Tables\Columns\IconColumn::make('is_active')
                    ->boolean()
                    ->sortable()
                    ->label('Active'),
                Tables\Columns\IconColumn::make('featured')
                    ->boolean()
                    ->sortable(),
                Tables\Columns\IconColumn::make('ethics_pledge_signed')
                    ->boolean()
                    ->label('Ethics Pledge')
                    ->toggleable(),
                Tables\Columns\TextColumn::make('created_at')
                    ->dateTime()
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
            ])
            ->filters([
                Tables\Filters\TernaryFilter::make('is_verified')
                    ->label('Verified'),
                Tables\Filters\TernaryFilter::make('is_active')
                    ->label('Active'),
                Tables\Filters\TernaryFilter::make('featured')
                    ->label('Featured'),
                Tables\Filters\SelectFilter::make('category')
                    ->options([
                        'Food & Beverage' => 'Food & Beverage',
                        'Retail' => 'Retail',
                        'Services' => 'Services',
                        'Construction' => 'Construction',
                        'Healthcare' => 'Healthcare',
                        'Education' => 'Education',
                        'Technology' => 'Technology',
                        'Agriculture' => 'Agriculture',
                        'Other' => 'Other',
                    ]),
            ])
            ->actions([
                Tables\Actions\ViewAction::make(),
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
            'index' => Pages\ListBusinesses::route('/'),
            'create' => Pages\CreateBusiness::route('/create'),
            'edit' => Pages\EditBusiness::route('/{record}/edit'),
        ];
    }
}
