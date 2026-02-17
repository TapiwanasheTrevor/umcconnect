<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class DiscussionReply extends Model
{
    use HasFactory;

    protected $fillable = [
        'discussion_id',
        'user_id',
        'parent_reply_id',
        'content',
    ];

    /**
     * Relationships
     */
    public function discussion()
    {
        return $this->belongsTo(Discussion::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function parentReply()
    {
        return $this->belongsTo(DiscussionReply::class, 'parent_reply_id');
    }

    public function replies()
    {
        return $this->hasMany(DiscussionReply::class, 'parent_reply_id');
    }
}
