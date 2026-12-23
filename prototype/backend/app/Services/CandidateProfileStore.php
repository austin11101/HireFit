<?php

namespace App\Services;

use Illuminate\Support\Facades\Crypt;
use RuntimeException;

// Private, single-host prototype storage. No CV or application records are written.
final class CandidateProfileStore
{
    public function __construct(private readonly string $directory) {}

    public function transact(int $actorId, string $identityHash, callable $operation): mixed
    {
        if ($actorId < 1 || ! preg_match('/^[a-f0-9]{64}$/', $identityHash)) throw new RuntimeException('Invalid profile identity.');
        if (! is_dir($this->directory) && ! mkdir($this->directory, 0700, true) && ! is_dir($this->directory)) {
            throw new RuntimeException('Profile storage unavailable.');
        }
        $namespace = hash('sha256', $actorId.':'.$identityHash);
        $path = $this->directory.'/'.$namespace.'.enc';
        $lock = fopen($this->directory.'/'.$namespace.'.lock', 'c');
        if (! $lock) throw new RuntimeException('Profile lock unavailable.');
        try {
            if (! flock($lock, LOCK_EX)) throw new RuntimeException('Profile lock unavailable.');
            $contents = is_file($path) ? Crypt::decryptString(file_get_contents($path)) : null;
            $current = $contents === null ? null : json_decode($contents, true, 512, JSON_THROW_ON_ERROR);
            [$result, $replacement] = $operation($current);
            if ($replacement !== null) {
                $temporary = tempnam($this->directory, 'profile-');
                if ($temporary === false) throw new RuntimeException('Profile storage unavailable.');
                try {
                    chmod($temporary, 0600);
                    $encrypted = Crypt::encryptString(json_encode($replacement, JSON_THROW_ON_ERROR));
                    if (file_put_contents($temporary, $encrypted) !== strlen($encrypted) || ! rename($temporary, $path)) {
                        throw new RuntimeException('Profile storage unavailable.');
                    }
                } finally { if (is_file($temporary)) unlink($temporary); }
            }
            return $result;
        } finally { flock($lock, LOCK_UN); fclose($lock); }
    }
}
