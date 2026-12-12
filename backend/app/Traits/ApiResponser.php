<?php

namespace App\Traits;

trait ApiResponser
{
    protected function success($data = null, string $message = 'Opération réussie.', int $code = 200)
    {
        return response()->json([
            'success' => true,
            'message' => $message,
            'data' => $data,
        ], $code);
    }

    protected function error(string $message = 'Une erreur est survenue.', int $code = 400, $errors = null)
    {
        return response()->json([
            'success' => false,
            'message' => $message,
            'errors' => $errors,
        ], $code);
    }
}
