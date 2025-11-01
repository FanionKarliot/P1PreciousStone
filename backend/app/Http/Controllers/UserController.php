<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class UserController extends Controller
{
    public function index() {
        $auth = Auth::user();
        $isAuthenticated = true;

        if (!$auth) {
            $error = 'non connécté';
            $isAuthenticated = false;
            return response()->json([
                'error' => $error,
                'isAuthenticated' => $isAuthenticated,
            ]);
        }

        return response()->json([
            'user' => $auth,
            'isAuthenticated' => $isAuthenticated,
        ]);
    }
}
