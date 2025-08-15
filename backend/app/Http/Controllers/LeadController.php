<?php

namespace App\Http\Controllers;

use App\Models\Lead;
use Illuminate\Http\Request;

class LeadController extends Controller
{
    public function index(){
        try {
            $leads = Lead::orderByDesc('created_at')->get();
            return response()->json($leads, 201);
        } catch (\Throwable $th) {
            return response()->json([
                'message' => $th, 500
            ]);
        }
    }

    public function store (Request $request){
        try {
            $validated = $request->validate([
            'fullname' => 'required|string|max:150',
            'email'    => 'required|email|max:191',
            'phone'    => 'nullable|string|max:30',
            'company'  => 'nullable|string|max:150',
            'source'   => 'nullable|string|max:50'
        ]);

        // Création du lead
        $lead = Lead::create($validated);

        return response()->json([
            'message' => 'Lead enregistré avec succès.',
            'data'    => $lead
        ], 201);
        } catch (\Throwable $th) {
            return response()->json([
                'message' => $th, 500
            ]);
        }
    } 
}
