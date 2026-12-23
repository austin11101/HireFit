<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class DemoShowcaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call(DemoSeeder::class);
        DB::transaction(function () {
            $north = DB::table('demo_actors')->where('token_hash', hash('sha256', 'demo-riley'))->value('organisation_id');
            $harbour = DB::table('demo_actors')->where('token_hash', hash('sha256', 'demo-jordan'))->value('organisation_id');
            $managerHash = hash('sha256', 'demo-morgan');
            if (!DB::table('demo_actors')->where('token_hash', $managerHash)->exists()) {
                DB::table('demo_actors')->insert(['name' => 'Morgan · Demo manager', 'role' => 'recruiter',
                    'organisation_id' => $north, 'token_hash' => $managerHash, 'can_manage_organisation' => true,
                    'can_manage_vacancies' => true, 'can_review_applications' => true,
                    'can_manage_lifecycle_exceptions' => true]);
            }
            $vacancy = function ($org, $title) {
                $template = DB::table('demo_vacancies')->orderBy('id')->value('requirements');
                return DB::table('demo_vacancies')->where('organisation_id', $org)->where('title', $title)->value('id')
                    ?? DB::table('demo_vacancies')->insertGetId([
                        'organisation_id' => $org, 'title' => $title, 'requirements' => $template,
                        'description' => 'Fictional ' . $title . ' role.', 'requirements_confirmed' => true,
                    ]);
            };
            $frontend = $vacancy($north, 'Frontend Engineer');
            $data = $vacancy($north, 'Data Engineer');
            $backend = DB::table('demo_vacancies')->where('organisation_id', $north)->where('title', 'Backend Engineer')->value('id');
            $platform = DB::table('demo_vacancies')->where('organisation_id', $harbour)->where('title', 'Platform Engineer')->value('id');
            $actor = function ($name, $token) {
                $hash = hash('sha256', $token);
                return DB::table('demo_actors')->where('token_hash', $hash)->value('id')
                    ?? DB::table('demo_actors')->insertGetId(['name' => $name, 'role' => 'candidate', 'token_hash' => $hash]);
            };
            $alex = DB::table('demo_actors')->where('token_hash', hash('sha256', 'demo-alex'))->value('id');
            $maya = $actor('Maya Chen', 'demo-maya');
            $daniel = $actor('Daniel Okafor', 'demo-daniel');
            $priya = $actor('Priya Shah', 'demo-priya');
            foreach ([
                [$alex, $frontend, 'under_review', true],
                [$alex, $platform, 'withdrawn', true],
                [$maya, $backend, 'under_review', true],
                [$daniel, $frontend, 'shortlisted', true],
                [$priya, $data, 'submitted', false],
            ] as [$candidate, $job, $status, $validated]) {
                if (DB::table('demo_applications')->where('candidate_id', $candidate)->where('vacancy_id', $job)->exists()) {
                    continue;
                }
                $cv = null;
                if ($validated) {
                    $cv = DB::table('demo_cv_versions')->where('candidate_id', $candidate)->where('validated', true)->value('id')
                        ?? DB::table('demo_cv_versions')->insertGetId([
                            'candidate_id' => $candidate, 'version' => 1, 'validated' => true,
                            'evidence' => json_encode(DemoSeeder::evidence()),
                        ]);
                }
                DB::table('demo_applications')->insert([
                    'candidate_id' => $candidate, 'vacancy_id' => $job, 'cv_version_id' => $cv,
                    'status' => $status, 'created_at' => now(), 'updated_at' => now(),
                ]);
            }
        });
    }
}
