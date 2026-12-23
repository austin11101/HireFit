<?php

namespace App\Http\Controllers;

use App\Services\CandidateCvLibrary;
use App\Services\CvFileInspection;
use App\Services\DemoActor;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use RuntimeException;
use Symfony\Component\HttpFoundation\Response;

final class CandidateCvLibraryController extends Controller
{
    private function actor(Request $request): object
    {
        $actor = DemoActor::current($request);
        abort_unless($actor->role === 'candidate', 403);
        return $actor;
    }

    private function entries(object $actor, array $state): array
    {
        $rows = [];
        foreach (DB::table('demo_cv_versions')->where('candidate_id', $actor->id)->orderBy('version')->get() as $cv) {
            $key = 'demo-'.$cv->id;
            $rows[] = ['key' => $key, 'cvId' => $key, 'versionId' => (int) $cv->id,
                'version' => (int) $cv->version, 'label' => $state['labels'][$key] ?? 'CV '. $cv->version,
                'filename' => null, 'uploadedAt' => null, 'format' => null,
                'status' => $cv->validated ? 'validated' : 'validation_pending', 'current' => $state['current'] === $key,
                'fileAvailable' => false];
        }
        foreach ($state['uploads'] as $upload) {
            $row = $upload;
            unset($row['bytes'], $row['sha256']);
            $row['label'] = $state['labels'][$row['key']] ?? $row['label'];
            $row['current'] = false;
            $row['fileAvailable'] = false;
            $rows[] = $row;
        }
        return $rows;
    }

    private function response(array $data, int $status = 200): Response
    {
        return response()->json($data, $status)->header('Cache-Control', 'no-store');
    }

    public function index(Request $request, CandidateCvLibrary $library)
    {
        $actor = $this->actor($request);
        return $this->response($library->transact($actor, fn ($s) => [
            ['entries' => $this->entries($actor, $s), 'revision' => $s['revision'],
                'currentVersionId' => $this->currentVersion($actor, $s)], null]));
    }

    private function currentVersion(object $actor, array $state): ?int
    {
        foreach ($this->entries($actor, $state) as $entry) {
            if ($entry['current'] && $entry['status'] === 'validated') return $entry['versionId'];
        }
        return null;
    }

    public function select(Request $request, CandidateCvLibrary $library)
    {
        $actor = $this->actor($request);
        $data = $request->validate(['key' => 'required|string|max:80', 'revision' => 'required|string|max:64']);
        $result = $library->transact($actor, function ($s) use ($actor, $data, $library) {
            abort_unless(hash_equals($s['revision'], $data['revision']), 409, 'CV library changed. Refresh and try again.');
            $entry = collect($this->entries($actor, $s))->firstWhere('key', $data['key']);
            abort_unless($entry, 404);
            abort_unless($entry['status'] === 'validated' && $entry['versionId'], 409, 'Only validated CVs can be selected.');
            $s['current'] = $entry['key'];
            $s = $library->change($s);
            return [['revision' => $s['revision'], 'currentVersionId' => $entry['versionId']], $s];
        });
        return $this->response($result);
    }

    public function rename(Request $request, string $key, CandidateCvLibrary $library)
    {
        $actor = $this->actor($request);
        $data = $request->validate(['label' => 'required|string|max:180', 'revision' => 'required|string|max:64']);
        abort_if(trim($data['label']) === '', 422, 'A label is required.');
        $result = $library->transact($actor, function ($s) use ($actor, $key, $data, $library) {
            abort_unless(hash_equals($s['revision'], $data['revision']), 409, 'CV library changed. Refresh and try again.');
            abort_unless(collect($this->entries($actor, $s))->contains('key', $key), 404);
            $s['labels'][$key] = trim($data['label']);
            $s = $library->change($s);
            return [['revision' => $s['revision']], $s];
        });
        return $this->response($result);
    }

    public function upload(Request $request, CandidateCvLibrary $library, CvFileInspection $inspection)
    {
        $actor = $this->actor($request);
        $max = (int) config('app.cv_max_bytes', 5 * 1024 * 1024);
        $request->validate(['file' => 'required|file|max:'.intdiv($max, 1024), 'label' => 'required|string|max:180',
            'revision' => 'required|string|max:64', 'cvId' => 'nullable|string|max:80']);
        abort_if(trim($request->input('label')) === '', 422, 'A display label is required.');
        $file = $request->file('file');
        try {
            $info = $inspection->inspect($file->getRealPath(), $file->getClientOriginalName(), $max);
        } catch (RuntimeException $e) {
            return $this->response(['message' => $e->getMessage()], 422);
        }
        $bytes = file_get_contents($file->getRealPath());
        abort_unless($bytes !== false && hash('sha256', $bytes) === $info['sha256'], 422, 'File integrity check failed.');
        $result = $library->transact($actor, function ($s) use ($actor, $request, $file, $info, $bytes, $library) {
            abort_unless(hash_equals($s['revision'], $request->string('revision')->toString()), 409, 'CV library changed. Refresh and try again.');
            $entries = collect($this->entries($actor, $s));
            foreach ($s['uploads'] as $existing) {
                abort_if(hash_equals($existing['sha256'], $info['sha256']), 409, 'This document is already in your CV library.');
            }
            $cvId = $request->input('cvId');
            if ($cvId) abort_unless($entries->contains('cvId', $cvId), 404);
            $cvId ??= 'local-'.Str::uuid();
            $version = 1 + (int) $entries->where('cvId', $cvId)->max('version');
            $key = 'upload-'.Str::uuid();
            $s['uploads'][] = ['key' => $key, 'cvId' => $cvId, 'versionId' => null, 'version' => $version,
                'label' => trim($request->input('label')), 'filename' => mb_substr(preg_replace('/[\x00-\x1F\x7F]/u', '', basename(str_replace('\\', '/', $file->getClientOriginalName()))) ?: 'cv.'.$info['format'], 0, 255),
                'uploadedAt' => now()->toIso8601String(), 'format' => $info['format'], 'status' => 'quarantined',
                'sha256' => $info['sha256'], 'bytes' => base64_encode($bytes)];
            $s = $library->change($s);
            return [['key' => $key, 'revision' => $s['revision'], 'status' => 'quarantined'], $s];
        });
        // No scan service is configured. Quarantined bytes cannot be selected or served.
        return $this->response($result, 201);
    }
}
