<?php

declare(strict_types=1);

namespace Models;

/**
 * Modèle gérant la récupération du classement général des scores.
 */
class ScoreModel
{
    private ApiClient $api;

    public function __construct(?ApiClient $api = null)
    {
        $this->api = $api ?? new ApiClient();
    }

    public function getClassement(int $limit = 50): array
    {
        $res = $this->api->get('/scores?limit=' . $limit);
        return $res['scores'] ?? [];
    }
}
