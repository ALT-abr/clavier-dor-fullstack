<?php

declare(strict_types=1);

namespace Models;

/**
 * Client HTTP léger reliant le site Web PHP MVC à l'API REST Node.js.
 */
class ApiClient
{
    private string $baseUrl;

    public function __construct(?string $baseUrl = null)
    {
        $this->baseUrl = rtrim($baseUrl ?? API_BASE_URL, '/');
    }

    public function get(string $endpoint, ?string $token = null): array
    {
        return $this->request('GET', $endpoint, null, $token);
    }

    public function post(string $endpoint, array $payload = [], ?string $token = null): array
    {
        return $this->request('POST', $endpoint, $payload, $token);
    }

    public function put(string $endpoint, array $payload = [], ?string $token = null): array
    {
        return $this->request('PUT', $endpoint, $payload, $token);
    }

    private function request(string $method, string $endpoint, ?array $payload, ?string $token): array
    {
        $url = $this->baseUrl . '/' . ltrim($endpoint, '/');
        $jwt = $token ?? ($_SESSION['jwt'] ?? null);

        $headers = [
            'Accept: application/json',
            'Content-Type: application/json',
        ];
        if (!empty($jwt)) {
            $headers[] = 'Authorization: Bearer ' . $jwt;
        }

        $body = $payload !== null ? json_encode($payload, JSON_UNESCAPED_UNICODE) : null;

        if (function_exists('curl_init')) {
            [$status, $rawBody] = $this->sendWithCurl($method, $url, $headers, $body);
        } else {
            [$status, $rawBody] = $this->sendWithStreams($method, $url, $headers, $body);
        }

        $decoded = is_string($rawBody) && $rawBody !== '' ? json_decode($rawBody, true) : [];
        if (!is_array($decoded)) {
            $decoded = [];
        }

        if ($status >= 400) {
            if ($status === 401 && !empty($_SESSION['jwt']) && $endpoint !== '/auth/login') {
                unset($_SESSION['jwt'], $_SESSION['user']);
            }
            $message = (string) ($decoded['error'] ?? "Erreur API (HTTP {$status}).");
            throw new ApiException($message, $status);
        }

        return $decoded;
    }

    private function sendWithCurl(string $method, string $url, array $headers, ?string $body): array
    {
        $ch = curl_init($url);
        curl_setopt_array($ch, [
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_CUSTOMREQUEST => $method,
            CURLOPT_HTTPHEADER => $headers,
            CURLOPT_TIMEOUT => 10,
            CURLOPT_CONNECTTIMEOUT => 5,
        ]);

        if ($body !== null && $method !== 'GET') {
            curl_setopt($ch, CURLOPT_POSTFIELDS, $body);
        }

        $raw = curl_exec($ch);
        if ($raw === false) {
            $err = curl_error($ch);
            throw new ApiException(
                "Impossible de contacter l'API (" . $this->baseUrl . ") : {$err}. Vérifiez que backend_api est démarré.",
                503
            );
        }

        $status = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);

        return [$status, $raw];
    }

    private function sendWithStreams(string $method, string $url, array $headers, ?string $body): array
    {
        $options = [
            'http' => [
                'method' => $method,
                'header' => implode("\r\n", $headers),
                'timeout' => 10,
                'ignore_errors' => true,
            ],
        ];

        if ($body !== null && $method !== 'GET') {
            $options['http']['content'] = $body;
        }

        $context = stream_context_create($options);
        $raw = @file_get_contents($url, false, $context);
        if ($raw === false) {
            throw new ApiException(
                "Impossible de contacter l'API (" . $this->baseUrl . "). Vérifiez que backend_api est démarré.",
                503
            );
        }

        $status = 200;
        if (!empty($http_response_header[0]) && preg_match('/\s(\d{3})\s/', $http_response_header[0], $m)) {
            $status = (int) $m[1];
        }

        return [$status, $raw];
    }
}
