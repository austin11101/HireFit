<?php

namespace Tests\Unit;

use App\Services\CvFileInspection;
use PHPUnit\Framework\TestCase;
use RuntimeException;

final class CvFileInspectionTest extends TestCase
{
    public function test_valid_header_still_requires_scanning(): void
    {
        $path = tempnam(sys_get_temp_dir(), 'hirefit-test-');
        try {
            file_put_contents($path, "%PDF-1.4\nsynthetic test");
            $result = (new CvFileInspection)->inspect($path, 'example.pdf', 1024);
            self::assertTrue($result['requiresScan']);
            self::assertSame(hash_file('sha256', $path), $result['sha256']);
        } finally { unlink($path); }
    }

    public function test_disguised_and_oversized_files_are_rejected(): void
    {
        $path = tempnam(sys_get_temp_dir(), 'hirefit-test-');
        try {
            file_put_contents($path, 'synthetic plain text');
            foreach ([['fake.pdf', 1024], ['fake.docx', 1024], ['fake.pdf', 2]] as [$name, $limit]) {
                try {
                    (new CvFileInspection)->inspect($path, $name, $limit);
                    self::fail('Invalid file accepted');
                } catch (RuntimeException $e) {
                    self::assertNotSame('', $e->getMessage());
                }
            }
        } finally { unlink($path); }
    }
}
