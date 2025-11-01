<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class HomeController extends Controller
{
    public function index() {
        $auth = Auth::user();
        $isAuthenticated = true;

        if (!$auth) {
            $message = 'non connécté';
            $isAuthenticated = false;
            return response()->json([
                'message' => $message,
                'isAuthenticated' => $isAuthenticated,
            ]);
        }

        return response()->json([
            'user' => $auth,
            'isAuthenticated' => $isAuthenticated,
        ]);
    }
}
