<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Http;

Route::get('/test', fn() => response()->json(['message'=>'Hello from Laravel API!','status'=>'ok']));

Route::get('/symbols', function () {
    $res = Http::timeout(10)->get('https://api.frankfurter.app/currencies');
    if ($res->failed()) return response()->json(['success'=>false], 502);
    $symbols = [];
    foreach ($res->json() as $code => $name) {
        $symbols[$code] = ['code'=>$code, 'description'=>$name];
    }
    return response()->json(['success'=>true, 'symbols'=>$symbols]);
});

Route::get('/rates', function (Request $req) {
    $base = strtoupper($req->query('base', 'USD'));
    $res = Http::timeout(10)->get('https://api.frankfurter.app/latest', ['from'=>$base]);
    if ($res->failed()) return response()->json(['success'=>false], 502);
    $data = $res->json();
    return response()->json([
        'success'=>true,
        'base'=>$data['base'] ?? $base,
        'date'=>$data['date'] ?? null,
        'rates'=>$data['rates'] ?? [],
    ]);
});
