<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\DB;

class ProductController extends Controller
{
    // Retrieve all products from MySQL
    public function index()
    {
        $products = DB::connection('mysql')
            ->table('Products')
            ->get();

        return response()->json($products);
    }

    // Retrieve a single product by its ProductID
    public function show($id)
    {
        $product = DB::connection('mysql')
            ->table('Products')
            ->where('ProductID', $id)
            ->first();

        if (!$product) {
            return response()->json(['message' => 'Product not found'], 404 );
        }

        return response()->json($product);
    }
}