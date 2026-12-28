<?php

declare(strict_types=1);

namespace Models;

/**
 * Modèle gérant les étapes, rôles, parties, quizz et jokers via l'API.
 */
class PartieModel
{
    private ApiClient $api;

    public function __construct(?ApiClient $api = null)
    {
        $this->api = $api ?? new ApiClient();
    }

    public function getEtapes(): array
    {
        $res = $this->api->get('/etapes');
        return $res['etapes'] ?? [];
    }

    public function getRoles(): array
    {
        $res = $this->api->get('/roles');
        return $res['roles'] ?? [];
    }

    public function getHistorique(): array
    {
        $res = $this->api->get('/parties');
        return $res['parties'] ?? [];
    }

    public function demarrer(string $nomJoueur, string $avatar, string $roleCode): array
    {
        $res = $this->api->post('/parties', [
            'nom_joueur' => $nomJoueur,
            'avatar' => $avatar,
            'role_code' => $roleCode,
        ]);
        return $res['partie'] ?? [];
    }

    public function charger(int $partieId): array
    {
        $res = $this->api->get('/parties/' . $partieId);
        return $res['partie'] ?? [];
    }

    public function repondre(int $partieId, int $reponseId): array
    {
        return $this->api->post('/parties/' . $partieId . '/repondre', [
            'reponse_id' => $reponseId,
        ]);
    }

    public function utiliserJoker(int $partieId): array
    {
        return $this->api->post('/parties/' . $partieId . '/joker');
    }

    public function sauvegarder(int $partieId): array
    {
        return $this->api->post('/parties/' . $partieId . '/sauvegarder');
    }
}
