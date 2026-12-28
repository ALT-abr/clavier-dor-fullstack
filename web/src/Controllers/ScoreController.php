<?php

declare(strict_types=1);

namespace Controllers;

use Models\ApiException;
use Models\ScoreModel;
use Services\PdfScoreGenerator;

/**
 * Contrôleur du classement général et de l'export PDF des scores.
 */
class ScoreController
{
    private ScoreModel $scoreModel;

    public function __construct()
    {
        $this->scoreModel = new ScoreModel();
    }

    public function index(): void
    {
        requireLogin();

        $scores = [];
        $error = null;

        try {
            $scores = $this->scoreModel->getClassement(50);
        } catch (ApiException $e) {
            if ($e->getStatusCode() === 401) {
                setFlash('error', 'Votre session a expiré. Veuillez vous reconnecter.');
                redirect('index.php?p=connexion');
            }
            $error = $e->getMessage();
        }

        render('scores', [
            'scores' => $scores,
            'currentUserId' => (int) ($_SESSION['user']['id'] ?? 0),
            'error' => $error,
        ]);
    }

    public function exportPdf(): void
    {
        requireLogin();

        try {
            $scores = $this->scoreModel->getClassement(100);
        } catch (ApiException $e) {
            setFlash('error', 'Impossible d\'exporter les scores : ' . $e->getMessage());
            redirect('index.php?p=scores');
        }

        $pseudo = (string) ($_SESSION['user']['pseudo'] ?? 'Joueur');
        $pdfBinary = PdfScoreGenerator::generate($scores, $pseudo);

        $disposition = isset($_GET['download']) ? 'attachment' : 'inline';
        header('Content-Type: application/pdf');
        header('Content-Disposition: ' . $disposition . '; filename="scores-clavier-dor.pdf"');
        header('Content-Length: ' . strlen($pdfBinary));
        header('Cache-Control: private, max-age=0, must-revalidate');

        echo $pdfBinary;
        exit;
    }
}
