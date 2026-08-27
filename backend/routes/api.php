<?php

use App\Http\Controllers\Api\V1\ContinentController;
use App\Http\Controllers\Api\V1\CountryController;
use App\Http\Controllers\Api\V1\PlaceController;
use App\Http\Controllers\Api\V1\StoryController;
use App\Http\Controllers\Api\V1\VideoController;
use App\Http\Controllers\Api\V1\SearchController;
use App\Http\Controllers\Api\V1\AdController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| ALBATROSS Public REST API v1
|--------------------------------------------------------------------------
*/

Route::prefix('v1')->group(function () {

    // Continents
    Route::get('/continents', [ContinentController::class, 'index']);
    Route::get('/continents/{slug}', [ContinentController::class, 'show']);

    // Countries
    Route::get('/countries', [CountryController::class, 'index']);
    Route::get('/countries/{slug}', [CountryController::class, 'show']);
    Route::get('/continents/{slug}/countries', [ContinentController::class, 'countries']);

    // Places
    Route::get('/places', [PlaceController::class, 'index']);
    Route::get('/places/{slug}', [PlaceController::class, 'show']);
    Route::get('/countries/{slug}/places', [CountryController::class, 'places']);

    // Stories
    Route::get('/stories', [StoryController::class, 'index']);
    Route::get('/stories/{slug}', [StoryController::class, 'show']);
    Route::get('/countries/{slug}/stories', [CountryController::class, 'stories']);
    Route::get('/places/{slug}/stories', [PlaceController::class, 'stories']);

    // Videos
    Route::get('/videos', [VideoController::class, 'index']);
    Route::get('/videos/{slug}', [VideoController::class, 'show']);
    Route::get('/countries/{slug}/videos', [CountryController::class, 'videos']);

    // Search
    Route::get('/search', [SearchController::class, 'search']);

    // Telemetry & User Analytics
    Route::post('/telemetry/view', [\App\Http\Controllers\Api\V1\TelemetryController::class, 'recordView']);

    // Advertising (impression & click tracking)
    Route::get('/ads/{placement}', [AdController::class, 'forPlacement']);
    Route::post('/ads/{id}/impression', [AdController::class, 'trackImpression']);
    Route::post('/ads/{id}/click', [AdController::class, 'trackClick']);
});
