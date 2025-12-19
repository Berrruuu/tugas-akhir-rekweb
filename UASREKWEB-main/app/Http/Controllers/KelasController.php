<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Kelas;


class KelasController extends Controller
{
    public function create(Request $request)
    {
        Kelas::create($request->all());
        return response()->json(['message' => 'Kelas berhasil ditambahkan']);
    }

    public function read()
    {
        return response()->json(Kelas::all());
    }

    public function update(Request $request)
    {
        $kelas = Kelas::find($request->id);
        $kelas->update($request->all());
        return response()->json(['message' => 'Kelas berhasil diupdate']);
    }

    public function delete(Request $request)
    {
        Kelas::destroy($request->id);
        return response()->json(['message' => 'Kelas berhasil dihapus']);
    }
}
