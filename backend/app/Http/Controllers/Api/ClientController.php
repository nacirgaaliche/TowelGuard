<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreClientRequest;
use App\Http\Resources\ClientResource;
use App\Models\Client;
use App\Traits\ApiResponser;

class ClientController extends Controller
{
    use ApiResponser;

    public function index()
    {
        $clients = Client::latest()->paginate(15);
        return $this->success($clients);
    }

    public function store(StoreClientRequest $request)
    {
        $client = Client::create($request->validated());
        return $this->success(new ClientResource($client), 'Client créé.', 201);
    }

    public function show(Client $client)
    {
        $client->load('cautions.serviette');
        return $this->success(new ClientResource($client));
    }
}
