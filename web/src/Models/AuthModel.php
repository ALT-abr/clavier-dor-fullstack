<?php

declare(strict_types=1);

namespace Models;

/**
 * Modèle gérant l'authentification et le profil utilisateur via l'API.
 */
class AuthModel
{
    private ApiClient $api;

    public function __construct(?ApiClient $api = null)
    {
        $this->api = $api ?? new ApiClient();
    }

    public function login(string $email, string $password): array
    {
        return $this->api->post('/auth/login', [
            'email' => $email,
            'password' => $password,
        ]);
    }

    public function register(string $pseudo, string $email, string $password): array
    {
        return $this->api->post('/auth/register', [
            'pseudo' => $pseudo,
            'email' => $email,
            'password' => $password,
        ]);
    }

    public function getProfilEtStats(): array
    {
        return $this->api->get('/me');
    }

    public function updateProfil(array $payload): array
    {
        return $this->api->put('/me', $payload);
    }
}
