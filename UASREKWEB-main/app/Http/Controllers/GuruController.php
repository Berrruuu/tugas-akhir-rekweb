<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Guru;

class GuruController extends Controller
{
    public function create(Request $request)
    {
        Guru::create($request->all());
        return response()->json(['message' => 'Guru berhasil ditambahkan']);
    }

    public function read()
    {
        return response()->json(Guru::all());
    }

    public function update(Request $request)
    {
        $guru = Guru::find($request->id);
        $guru->update($request->all());
        return response()->json(['message' => 'Guru berhasil diupdate']);
    }

    public function delete(Request $request)
    {
        Guru::destroy($request->id);
        return response()->json(['message' => 'Guru berhasil dihapus']);
    }
}
