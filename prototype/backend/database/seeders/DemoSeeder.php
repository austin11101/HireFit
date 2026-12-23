<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class DemoSeeder extends Seeder
{
    public function run(): void
    {
        if (DB::table('demo_actors')->exists()) {
            return;
        }
        DB::transaction(function () {
            $org = DB::table('demo_organisations')->insertGetId(['name' => 'Northstar Labs']);
            $other = DB::table('demo_organisations')->insertGetId(['name' => 'Harbour Systems']);
            $actor = function ($name, $role, $token, $organisation = null) {
                return DB::table('demo_actors')->insertGetId([
                    'name' => $name, 'role' => $role, 'token_hash' => hash('sha256', $token),
                    'organisation_id' => $organisation,
                    'can_manage_organisation' => $role === 'recruiter',
                    'can_manage_vacancies' => $role === 'recruiter',
                    'can_review_applications' => $role === 'recruiter',
                ]);
            };
            $candidate = $actor('Alex Morgan', 'candidate', 'demo-alex');
            $sam = $actor('Sam Taylor', 'candidate', 'demo-sam');
            $actor('Riley Brooks', 'recruiter', 'demo-riley', $org);
            $actor('Jordan Lee', 'recruiter', 'demo-jordan', $other);
            $requirements = [
                ['id' => 'php', 'category' => 'skills', 'priority' => 'mandatory', 'label' => 'PHP development'],
                ['id' => 'laravel', 'category' => 'skills', 'priority' => 'preferred', 'label' => 'Laravel'],
                ['id' => 'postgres', 'category' => 'skills', 'priority' => 'optional', 'label' => 'PostgreSQL'],
                ['id' => 'delivery', 'category' => 'experience', 'priority' => 'mandatory', 'label' => 'Software delivery'],
                ['id' => 'degree', 'category' => 'education', 'priority' => 'preferred', 'label' => 'Relevant qualification'],
                ['id' => 'review', 'category' => 'responsibilities', 'priority' => 'mandatory', 'label' => 'Code reviews'],
                ['id' => 'cloud', 'category' => 'additional', 'priority' => 'optional', 'label' => 'Cloud operations'],
            ];
            $vacancy = DB::table('demo_vacancies')->insertGetId([
                'organisation_id' => $org, 'title' => 'Backend Engineer', 'requirements' => json_encode($requirements),
                'description' => 'Build and maintain backend services.', 'requirements_confirmed' => true,
            ]);
            DB::table('demo_vacancies')->insert([
                'organisation_id' => $other, 'title' => 'Platform Engineer', 'requirements' => json_encode($requirements),
                'description' => 'Build and maintain platform services.', 'requirements_confirmed' => true,
            ]);
            $cv = DB::table('demo_cv_versions')->insertGetId([
                'candidate_id' => $candidate, 'version' => 1, 'validated' => true,
                'evidence' => json_encode(self::evidence()),
            ]);
            DB::table('demo_cv_versions')->insert([
                'candidate_id' => $sam, 'version' => 1, 'validated' => false, 'evidence' => json_encode([]),
            ]);
            DB::table('demo_applications')->insert([
                'vacancy_id' => $vacancy, 'candidate_id' => $candidate, 'cv_version_id' => $cv,
                'status' => 'submitted', 'created_at' => now(), 'updated_at' => now(),
            ]);
        });
    }

    public static function evidence(): array
    {
        return [
            'php' => ['status' => 'full', 'references' => ['Fictional project A · PHP services']],
            'laravel' => ['status' => 'partial', 'references' => ['Fictional project A · framework integration']],
            'postgres' => ['status' => 'not_assessable', 'references' => []],
            'delivery' => ['status' => 'full', 'references' => ['Fictional project A · delivery']],
            'degree' => ['status' => 'full', 'references' => ['Fictional qualification']],
            'review' => ['status' => 'partial', 'references' => ['Fictional project B · peer review']],
            'cloud' => ['status' => 'not_evidenced', 'references' => []],
            '_metrics' => [
                'minimumProjects' => 3,
                'projects' => [
                    ['projectId' => 'A', 'kind' => 'direct', 'reference' => 'Fictional CV · project A'],
                    ['projectId' => 'A', 'kind' => 'direct', 'reference' => 'Fictional portfolio · project A'],
                    ['projectId' => 'B', 'kind' => 'direct', 'reference' => 'Fictional CV · project B'],
                    ['projectId' => 'C', 'kind' => 'related', 'reference' => 'Fictional CV · project C'],
                ],
                'periods' => [['2023-01-01', '2024-12-31'], ['2024-01-01', '2025-12-31']],
            ],
        ];
    }
}
