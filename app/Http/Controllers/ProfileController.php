<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProfileController extends Controller
{
    /**
     * Show user profile
     */
    public function show(User $user)
    {
        // This is the same as MemberController@show
        // Just redirect to members page for consistency
        return redirect()->route('members.show', $user);
    }
}
