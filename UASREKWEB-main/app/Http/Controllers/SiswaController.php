<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Siswa;


class SiswaController extends Controller
{
    public function create(Request $request)
    {
        Siswa::create($request->all());
        return response()->json(['message' => 'Siswa berhasil ditambahkan']);
    }

    public function read()
    {
        return response()->json(Siswa::all());
    }

    public function update(Request $request)
    {
        $siswa = Siswa::find($request->id);
        $siswa->update($request->all());
        return response()->json(['message' => 'Siswa berhasil diupdate']);
    }

    public function delete(Request $request)
    {
        Siswa::destroy($request->id);
        return response()->json(['message' => 'Siswa berhasil dihapus']);
    }
}
