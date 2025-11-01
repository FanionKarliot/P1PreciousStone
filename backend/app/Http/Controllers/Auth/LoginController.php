<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\RegisterRequest;
use App\Services\Contracts\UserServiceInteface;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class LoginController extends Controller
{
    public function __construct(
        private UserServiceInteface $userService
    ) {}

    public function login(Request $request)
    {
        $auth = Auth::attempt($request->only('email','password'));

       if (!$auth) {
            return response()->json([
                'success' => false,
                'error' => 'Connexion échouée',
            ], 401); // <- Code d'erreur HTTP ici
        }

        $user = Auth::user();

        $token = $user->createToken('App')->plainTextToken;

        return response()->json([
            'success' => true,
            'message' => 'Utilisateur créé avec succès',
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
            ],
            'token' => $token,
        ]);
    }
}
