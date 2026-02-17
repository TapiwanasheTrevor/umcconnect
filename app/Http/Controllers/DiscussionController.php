<?php

namespace App\Http\Controllers;

use App\Models\Discussion;
use App\Models\DiscussionReply;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DiscussionController extends Controller
{
    /**
     * Display discussions list
     */
    public function index(Request $request)
    {
        $discussions = Discussion::with(['user', 'replies'])
            ->when($request->category, function ($query) use ($request) {
                $query->where('category', $request->category);
            })
            ->latest()
            ->get()
            ->map(function ($discussion) {
                return [
                    'id' => $discussion->id,
                    'title' => $discussion->title,
                    'content' => $discussion->content,
                    'category' => $discussion->category,
                    'user' => [
                        'id' => $discussion->user->id,
                        'name' => $discussion->user->first_name . ' ' . $discussion->user->last_name,
                    ],
                    'replies_count' => $discussion->replies()->count(),
                    'created_at' => $discussion->created_at->diffForHumans(),
                ];
            });

        $categories = Discussion::distinct()->pluck('category')->filter()->values();

        return Inertia::render('discussions/index', [
            'discussions' => $discussions,
            'categories' => $categories,
        ]);
    }

    /**
     * Show discussion detail with replies
     */
    public function show(Discussion $discussion)
    {
        $discussion->load(['user', 'replies.user']);

        return Inertia::render('discussions/show', [
            'discussion' => [
                'id' => $discussion->id,
                'title' => $discussion->title,
                'content' => $discussion->content,
                'category' => $discussion->category,
                'user' => [
                    'id' => $discussion->user->id,
                    'name' => $discussion->user->first_name . ' ' . $discussion->user->last_name,
                ],
                'created_at' => $discussion->created_at->diffForHumans(),
                'replies' => $discussion->replies->map(function ($reply) {
                    return [
                        'id' => $reply->id,
                        'content' => $reply->content,
                        'user' => [
                            'id' => $reply->user->id,
                            'name' => $reply->user->first_name . ' ' . $reply->user->last_name,
                        ],
                        'created_at' => $reply->created_at->diffForHumans(),
                    ];
                }),
            ],
        ]);
    }

    /**
     * Show create discussion form
     */
    public function create()
    {
        $categories = [
            'General',
            'Faith & Theology',
            'Business & Work',
            'Community Service',
            'Family & Relationships',
            'Youth',
            'Technology',
            'Education',
            'Other',
        ];

        return Inertia::render('discussions/create', [
            'categories' => $categories,
        ]);
    }

    /**
     * Store new discussion
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'category' => 'required|string|max:100',
        ]);

        $discussion = Discussion::create([
            'user_id' => auth()->id(),
            ...$validated,
        ]);

        return redirect()->route('discussions.show', $discussion)
            ->with('success', 'Discussion created successfully!');
    }

    /**
     * Store reply to discussion
     */
    public function storeReply(Request $request, Discussion $discussion)
    {
        $validated = $request->validate([
            'content' => 'required|string',
        ]);

        DiscussionReply::create([
            'discussion_id' => $discussion->id,
            'user_id' => auth()->id(),
            'content' => $validated['content'],
        ]);

        return back()->with('success', 'Reply posted successfully!');
    }
}
