<?php

namespace App\Http\Controllers;
use Illuminate\Support\Facades\Hash;
use Illuminate\Http\Request;
use App\Models\User;
use App\Http\Requests\UserRequest;
use Illuminate\Support\Facades\Auth;


class UserController extends Controller
{

     public function register(Request $request)
    {
        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
        ]);

        return response()->json($user, 201);
    }



public  function login(UserRequest $request)
{
   $user = User::where('email', $request->email)->first();

        if (!$user) {
            return response()->json(['message' => 'User Not Found']); // need translate 
        }
        
        if (!Hash::check($request->input('password'), $user->password)) {

            return response()->json(['message' => 'wrong password']); // need translate 

        }

    return response()->json([
        'token' => $user->createToken('auth_token')->plainTextToken,
        'user' => [
            'name' => $user->name,
            'email' => $user->email,
            'id'=>$user->id
        ]
    ]);
}



public function getUser($id)
    {
        $user = User::with(['skills', 'experiences','interests','education'])->find($id);

        if (!$user) {
            return response()->json([
                'message' => 'User not found'
            ], 404);
        }

        return response()->json($user);
    }

}
