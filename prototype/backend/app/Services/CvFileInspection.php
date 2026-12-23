<?php

namespace App\Services;

use finfo;
use RuntimeException;
use ZipArchive;

/** Preliminary format checks only. Passing does not establish malware safety or CV eligibility. */
final class CvFileInspection
{
    public function inspect(string $path, string $originalName, int $maxBytes, int $maxArchiveEntries = 4096): array
    {
        if ($maxBytes < 1 || $maxBytes > intdiv(PHP_INT_MAX, 10) || $maxArchiveEntries < 1 || ! is_file($path) || ! is_readable($path)) {
            throw new RuntimeException('File inspection unavailable.');
        }
        $size = filesize($path);
        if ($size === false || $size < 1 || $size > $maxBytes) {
            throw new RuntimeException('File size is outside the permitted limit.');
        }
        $extension = strtolower(pathinfo($originalName, PATHINFO_EXTENSION));
        $mime = (new finfo(FILEINFO_MIME_TYPE))->file($path);
        if ($extension === 'pdf') {
            $handle = fopen($path, 'rb');
            if ($handle === false) throw new RuntimeException('File inspection unavailable.');
            try { $header = fread($handle, 5); } finally { fclose($handle); }
            if ($mime !== 'application/pdf' || $header !== '%PDF-') {
                throw new RuntimeException('Invalid PDF content.');
            }
        } elseif ($extension === 'docx') {
            if (! class_exists(ZipArchive::class) || ! in_array($mime, [
                'application/zip', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            ], true)) throw new RuntimeException('Invalid or unsupported DOCX content.');
            $zip = new ZipArchive;
            if ($zip->open($path, ZipArchive::CHECKCONS | ZipArchive::RDONLY) !== true) {
                throw new RuntimeException('Invalid DOCX archive.');
            }
            try {
                if ($zip->numFiles > $maxArchiveEntries) {
                    throw new RuntimeException('DOCX archive exceeds the inspection entry limit.');
                }
                if ($zip->locateName('[Content_Types].xml') === false || $zip->locateName('word/document.xml') === false
                    || $zip->locateName('word/vbaProject.bin') !== false) {
                    throw new RuntimeException('Invalid or macro-enabled DOCX content.');
                }
                // No extraction occurs here. Bound expanded size before any downstream processing.
                $expanded = 0;
                for ($i = 0; $i < $zip->numFiles; $i++) {
                    $entry = $zip->statIndex($i);
                    if ($entry === false) throw new RuntimeException('Invalid DOCX entry.');
                    $expanded += $entry['size'];
                    if ($expanded > $maxBytes * 10) throw new RuntimeException('DOCX expanded size exceeds the inspection limit.');
                }
            } finally { $zip->close(); }
        } else {
            throw new RuntimeException('Unsupported CV format.');
        }
        $digest = hash_file('sha256', $path);
        if ($digest === false) throw new RuntimeException('File integrity check unavailable.');
        return ['format' => $extension, 'bytes' => $size, 'sha256' => $digest, 'requiresScan' => true];
    }
}
