<?php

declare(strict_types=1);

namespace Services;

/**
 * Générateur PDF natif (PDF 1.4, A4 portrait) pour l'export clair des scores Clavier d'Or.
 * Aucune dépendance externe requise : produit directement un fichier PDF valide.
 */
class PdfScoreGenerator
{
    private const PAGE_WIDTH = 595.28;
    private const PAGE_HEIGHT = 841.89;
    private const MARGIN_X = 40.0;

    /**
     * Génère le contenu binaire PDF du classement des scores.
     */
    public static function generate(array $scores, string $exportedBy): string
    {
        $totalParties = count($scores);
        $meilleurScore = $totalParties > 0 ? (int) ($scores[0]['score'] ?? 0) : 0;
        $totalClaviers = 0;
        foreach ($scores as $s) {
            if (!empty($s['clavier_dor_obtenu'])) {
                $totalClaviers++;
            }
        }

        $dateExport = date('d/m/Y à H:i');
        $pagesStreams = [];

        // Découpe en pages : 22 lignes sur la 1re page (avec en-tête + résumé), 28 sur les suivantes
        $chunks = [];
        if ($totalParties === 0) {
            $chunks[] = [];
        } else {
            $chunks[] = array_slice($scores, 0, 22);
            $offset = 22;
            while ($offset < $totalParties) {
                $chunks[] = array_slice($scores, $offset, 28);
                $offset += 28;
            }
        }

        $totalPages = count($chunks);

        foreach ($chunks as $pageIndex => $rows) {
            $pageNum = $pageIndex + 1;
            $stream = '';

            // En-tête sombre avec filet doré
            $stream .= self::rectFill(0, self::PAGE_HEIGHT - 96, self::PAGE_WIDTH, 96, 0.043, 0.067, 0.125);
            $stream .= self::rectFill(0, self::PAGE_HEIGHT - 100, self::PAGE_WIDTH, 4, 0.898, 0.725, 0.298);

            $stream .= self::text("CLAVIER D'OR", self::MARGIN_X, self::PAGE_HEIGHT - 38, 'F2', 11, 0.898, 0.725, 0.298);
            $stream .= self::text('Classement officiel des scores', self::MARGIN_X, self::PAGE_HEIGHT - 64, 'F2', 20, 0.945, 0.961, 0.976);
            $stream .= self::text(
                'Exporté le ' . $dateExport . ' par ' . $exportedBy,
                self::MARGIN_X,
                self::PAGE_HEIGHT - 84,
                'F1',
                9.5,
                0.72,
                0.78,
                0.86
            );

            $cursorY = self::PAGE_HEIGHT - 126;

            // Encadrés KPI uniquement sur la 1re page
            if ($pageIndex === 0) {
                $boxW = (self::PAGE_WIDTH - 2 * self::MARGIN_X - 20) / 3;
                $boxH = 54;
                $boxY = $cursorY - $boxH;

                $kpis = [
                    ['PARTIES CLASSÉES', (string) $totalParties, 0.220, 0.741, 0.973],
                    ['MEILLEUR SCORE', number_format($meilleurScore, 0, ',', ' ') . ' pts', 0.898, 0.725, 0.298],
                    ["CLAVIERS D'OR GAGNÉS", (string) $totalClaviers, 0.204, 0.827, 0.600],
                ];

                foreach ($kpis as $i => [$label, $val, $r, $g, $b]) {
                    $x = self::MARGIN_X + $i * ($boxW + 10);
                    $stream .= self::rectFill($x, $boxY, $boxW, $boxH, 0.95, 0.96, 0.98);
                    $stream .= self::rectStroke($x, $boxY, $boxW, $boxH, 0.82, 0.86, 0.91, 0.8);
                    $stream .= self::rectFill($x, $boxY + $boxH - 3, $boxW, 3, $r, $g, $b);
                    $stream .= self::text($label, $x + 12, $boxY + 34, 'F2', 8, 0.35, 0.42, 0.52);
                    $stream .= self::text($val, $x + 12, $boxY + 13, 'F2', 15, 0.08, 0.11, 0.20);
                }

                $cursorY = $boxY - 24;
            }

            // En-tête du tableau
            $tableW = self::PAGE_WIDTH - 2 * self::MARGIN_X;
            $headerH = 26;
            $rowH = 23;
            $headerY = $cursorY - $headerH;

            $stream .= self::rectFill(self::MARGIN_X, $headerY, $tableW, $headerH, 0.075, 0.110, 0.192);

            $cols = [
                'rang' => self::MARGIN_X + 10,
                'joueur' => self::MARGIN_X + 52,
                'role' => self::MARGIN_X + 162,
                'etape' => self::MARGIN_X + 278,
                'date' => self::MARGIN_X + 398,
                'score' => self::MARGIN_X + 462,
            ];

            $stream .= self::text('RANG', $cols['rang'], $headerY + 9, 'F2', 8.5, 0.898, 0.725, 0.298);
            $stream .= self::text('JOUEUR', $cols['joueur'], $headerY + 9, 'F2', 8.5, 0.945, 0.961, 0.976);
            $stream .= self::text('RÔLE', $cols['role'], $headerY + 9, 'F2', 8.5, 0.945, 0.961, 0.976);
            $stream .= self::text('ÉTAPE ATTEINTE', $cols['etape'], $headerY + 9, 'F2', 8.5, 0.945, 0.961, 0.976);
            $stream .= self::text('DATE', $cols['date'], $headerY + 9, 'F2', 8.5, 0.945, 0.961, 0.976);
            $stream .= self::text('SCORE', $cols['score'], $headerY + 9, 'F2', 8.5, 0.898, 0.725, 0.298);

            $rowY = $headerY;

            if (empty($rows)) {
                $rowY -= 32;
                $stream .= self::text(
                    'Aucun score enregistré pour le moment.',
                    self::MARGIN_X + 12,
                    $rowY + 10,
                    'F1',
                    10,
                    0.4,
                    0.45,
                    0.55
                );
            } else {
                foreach ($rows as $idx => $item) {
                    $rowY -= $rowH;
                    $rang = (int) ($item['rang'] ?? ($idx + 1));
                    $isTop3 = $rang <= 3;

                    if ($isTop3) {
                        $stream .= self::rectFill(self::MARGIN_X, $rowY, $tableW, $rowH, 0.996, 0.976, 0.910);
                    } elseif ($idx % 2 === 1) {
                        $stream .= self::rectFill(self::MARGIN_X, $rowY, $tableW, $rowH, 0.965, 0.973, 0.985);
                    }

                    // Bordure inférieure légère
                    $stream .= self::line(self::MARGIN_X, $rowY, self::MARGIN_X + $tableW, $rowY, 0.86, 0.89, 0.93, 0.5);

                    $textY = $rowY + 8;
                    $fontRow = $isTop3 ? 'F2' : 'F1';

                    $rangLabel = '#' . $rang;
                    $joueur = self::truncate((string) ($item['joueur'] ?? '—'), 18);
                    $role = self::truncate((string) ($item['role'] ?? '—'), 18);
                    $etape = self::truncate((string) ($item['etape'] ?? '—'), 20);
                    $date = formatDateFr((string) ($item['date'] ?? ''));
                    $scoreText = number_format((int) ($item['score'] ?? 0), 0, ',', ' ') . ' pts';

                    $stream .= self::text($rangLabel, $cols['rang'], $textY, 'F2', 9.5, $isTop3 ? 0.72 : 0.25, $isTop3 ? 0.50 : 0.30, $isTop3 ? 0.05 : 0.40);
                    $stream .= self::text($joueur, $cols['joueur'], $textY, $fontRow, 9.5, 0.08, 0.11, 0.20);
                    $stream .= self::text($role, $cols['role'], $textY, 'F1', 9, 0.28, 0.34, 0.44);
                    $stream .= self::text($etape, $cols['etape'], $textY, 'F1', 9, 0.20, 0.26, 0.36);
                    $stream .= self::text($date, $cols['date'], $textY, 'F1', 9, 0.35, 0.42, 0.52);
                    $stream .= self::text($scoreText, $cols['score'], $textY, 'F2', 9.5, 0.08, 0.11, 0.20);
                }
            }

            // Cadre autour du tableau
            $tableBottom = $rowY;
            $stream .= self::rectStroke(self::MARGIN_X, $tableBottom, $tableW, $cursorY - $tableBottom, 0.78, 0.83, 0.89, 0.7);

            // Pied de page
            $stream .= self::line(self::MARGIN_X, 42, self::PAGE_WIDTH - self::MARGIN_X, 42, 0.85, 0.88, 0.92, 0.6);
            $stream .= self::text("Clavier d'Or (V3) - Export PDF des scores", self::MARGIN_X, 26, 'F1', 8.5, 0.45, 0.50, 0.58);
            $stream .= self::text("Page {$pageNum} / {$totalPages}", self::PAGE_WIDTH - self::MARGIN_X - 55, 26, 'F1', 8.5, 0.45, 0.50, 0.58);

            $pagesStreams[] = $stream;
        }

        return self::assemblePdf($pagesStreams);
    }

    /**
     * Assemble les objets PDF 1.4 et calcule automatiquement la table xref.
     */
    private static function assemblePdf(array $pagesStreams): string
    {
        $objects = [];
        // 1: Catalog, 2: Pages, 3: Helvetica, 4: Helvetica-Bold
        $objects[1] = '';
        $objects[2] = '';
        $objects[3] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>';
        $objects[4] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>';

        $pageIds = [];
        $nextId = 5;

        foreach ($pagesStreams as $stream) {
            $contentId = $nextId++;
            $pageId = $nextId++;
            $pageIds[] = $pageId;

            $objects[$contentId] = "<< /Length " . strlen($stream) . " >>\nstream\n{$stream}\nendstream";
            $objects[$pageId] = sprintf(
                '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 %.2F %.2F] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents %d 0 R >>',
                self::PAGE_WIDTH,
                self::PAGE_HEIGHT,
                $contentId
            );
        }

        $kids = implode(' ', array_map(static fn (int $id): string => "{$id} 0 R", $pageIds));
        $objects[1] = '<< /Type /Catalog /Pages 2 0 R >>';
        $objects[2] = "<< /Type /Pages /Kids [{$kids}] /Count " . count($pageIds) . ' >>';

        ksort($objects);

        $pdf = "%PDF-1.4\n%\xE2\xE3\xCF\xD3\n";
        $offsets = [0 => 0];

        foreach ($objects as $id => $body) {
            $offsets[$id] = strlen($pdf);
            $pdf .= "{$id} 0 obj\n{$body}\nendobj\n";
        }

        $xrefOffset = strlen($pdf);
        $count = count($objects) + 1;
        $pdf .= "xref\n0 {$count}\n";
        $pdf .= "0000000000 65535 f \n";
        for ($i = 1; $i < $count; $i++) {
            $pdf .= sprintf("%010d 00000 n \n", $offsets[$i]);
        }

        $pdf .= "trailer\n<< /Size {$count} /Root 1 0 R >>\n";
        $pdf .= "startxref\n{$xrefOffset}\n%%EOF";

        return $pdf;
    }

    private static function text(string $txt, float $x, float $y, string $font, float $size, float $r, float $g, float $b): string
    {
        $encoded = self::escapePdfText($txt);
        return sprintf(
            "BT /%s %.1F Tf %.3F %.3F %.3F rg 1 0 0 1 %.2F %.2F Tm (%s) Tj ET\n",
            $font,
            $size,
            $r,
            $g,
            $b,
            $x,
            $y,
            $encoded
        );
    }

    private static function rectFill(float $x, float $y, float $w, float $h, float $r, float $g, float $b): string
    {
        return sprintf("%.3F %.3F %.3F rg %.2F %.2F %.2F %.2F re f\n", $r, $g, $b, $x, $y, $w, $h);
    }

    private static function rectStroke(float $x, float $y, float $w, float $h, float $r, float $g, float $b, float $lineWidth): string
    {
        return sprintf("%.2F w %.3F %.3F %.3F RG %.2F %.2F %.2F %.2F re S\n", $lineWidth, $r, $g, $b, $x, $y, $w, $h);
    }

    private static function line(float $x1, float $y1, float $x2, float $y2, float $r, float $g, float $b, float $lineWidth): string
    {
        return sprintf("%.2F w %.3F %.3F %.3F RG %.2F %.2F m %.2F %.2F l S\n", $lineWidth, $r, $g, $b, $x1, $y1, $x2, $y2);
    }

    private static function truncate(string $text, int $max): string
    {
        if (function_exists('mb_strlen') && function_exists('mb_substr')) {
            return mb_strlen($text, 'UTF-8') > $max ? mb_substr($text, 0, $max - 1, 'UTF-8') . '.' : $text;
        }
        return strlen($text) > $max ? substr($text, 0, $max - 1) . '.' : $text;
    }

    private static function escapePdfText(string $text): string
    {
        // Normalise les apostrophes typographiques puis convertit en Windows-1252 (WinAnsiEncoding)
        $text = str_replace(["\u{2019}", "\u{2018}", "\u{2022}", "\u{2014}"], ["'", "'", '-', '-'], $text);
        if (function_exists('iconv')) {
            $converted = @iconv('UTF-8', 'Windows-1252//TRANSLIT//IGNORE', $text);
            if ($converted !== false) {
                $text = $converted;
            }
        }
        return str_replace(['\\', '(', ')'], ['\\\\', '\\(', '\\)'], $text);
    }
}
