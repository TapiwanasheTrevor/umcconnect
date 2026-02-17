<?php

namespace App\Http\Controllers;

use App\Models\Devotional;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DevotionalController extends Controller
{
    public function index(Request $request)
    {
        $devotionals = Devotional::with('author')
            ->where('status', 'published')
            ->orderBy('date', 'desc')
            ->get()
            ->map(function ($devotional) {
                return [
                    'id' => $devotional->id,
                    'title' => $devotional->title,
                    'date' => $devotional->date->format('Y-m-d'),
                    'scripture_reference' => $devotional->scripture_reference,
                    'theme' => $devotional->theme,
                    'image' => $devotional->image,
                    'author' => [
                        'id' => $devotional->author->id,
                        'name' => $devotional->author->first_name . ' ' . $devotional->author->last_name,
                    ],
                ];
            });

        return Inertia::render('devotionals/index', [
            'devotionals' => $devotionals,
        ]);
    }

    public function show(Devotional $devotional)
    {
        $devotional->load('author');

        return Inertia::render('devotionals/show', [
            'devotional' => [
                'id' => $devotional->id,
                'title' => $devotional->title,
                'date' => $devotional->date->format('l, F j, Y'),
                'scripture_reference' => $devotional->scripture_reference,
                'scripture_text' => $devotional->scripture_text,
                'reflection' => $devotional->reflection,
                'prayer' => $devotional->prayer,
                'theme' => $devotional->theme,
                'tags' => $devotional->tags ?? [],
                'image' => $devotional->image,
                'author' => [
                    'id' => $devotional->author->id,
                    'name' => $devotional->author->first_name . ' ' . $devotional->author->last_name,
                ],
            ],
        ]);
    }
}
