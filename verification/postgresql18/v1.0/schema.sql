-- HireFit PostgreSQL 18 test-only design v1.0
-- DESIGN FOR REVIEW ONLY. No execution authorised.
-- No extensions, external connections, roles, production objects or seed data.
CREATE SCHEMA hirefit_test_v1;
SET LOCAL search_path TO hirefit_test_v1, pg_catalog;

CREATE TABLE organisations (
    id bigint PRIMARY KEY
);
CREATE TABLE candidates (
    id bigint PRIMARY KEY
);
CREATE TABLE actors (
    id bigint PRIMARY KEY
);
CREATE TABLE memberships (
    actor_id bigint NOT NULL REFERENCES actors(id),
    organisation_id bigint NOT NULL REFERENCES organisations(id),
    can_review boolean NOT NULL DEFAULT false,
    PRIMARY KEY (actor_id, organisation_id)
);
CREATE TABLE vacancies (
    id bigint PRIMARY KEY,
    organisation_id bigint NOT NULL REFERENCES organisations(id),
    accepting boolean NOT NULL
);
CREATE TABLE vacancy_versions (
    vacancy_id bigint NOT NULL REFERENCES vacancies(id),
    version integer NOT NULL CHECK (version > 0),
    requirements jsonb NOT NULL,
    PRIMARY KEY (vacancy_id, version)
);
CREATE TABLE cv_versions (
    id bigint PRIMARY KEY,
    candidate_id bigint NOT NULL REFERENCES candidates(id),
    version integer NOT NULL CHECK (version > 0),
    validated boolean NOT NULL,
    digest text NOT NULL,
    UNIQUE (candidate_id, version),
    UNIQUE (id, candidate_id, version)
);
CREATE TABLE applications (
    id bigint PRIMARY KEY,
    candidate_id bigint NOT NULL REFERENCES candidates(id),
    vacancy_id bigint NOT NULL REFERENCES vacancies(id),
    status text NOT NULL CHECK (status IN ('submitted','under_review','shortlisted','offered','withdrawn','rejected','cancelled','accepted','declined','offer_expired')),
    submitted_vacancy_version integer NOT NULL,
    cv_id bigint,
    cv_version integer,
    previous_id bigint,
    UNIQUE (id, candidate_id, vacancy_id),
    FOREIGN KEY (vacancy_id, submitted_vacancy_version) REFERENCES vacancy_versions(vacancy_id, version),
    CHECK ((cv_id IS NULL) = (cv_version IS NULL)),
    FOREIGN KEY (cv_id, candidate_id, cv_version) REFERENCES cv_versions(id, candidate_id, version) MATCH SIMPLE,
    FOREIGN KEY (previous_id, candidate_id, vacancy_id) REFERENCES applications(id, candidate_id, vacancy_id) MATCH SIMPLE,
    CHECK (previous_id IS NULL OR previous_id <> id)
);
CREATE UNIQUE INDEX applications_active_unique ON applications(candidate_id, vacancy_id)
    WHERE status IN ('submitted','under_review','shortlisted','offered');
CREATE TABLE assessments (
    id bigint PRIMARY KEY,
    application_id bigint NOT NULL,
    candidate_id bigint NOT NULL,
    vacancy_id bigint NOT NULL,
    cv_id bigint NOT NULL,
    cv_version integer NOT NULL,
    vacancy_version integer NOT NULL,
    configuration_version text NOT NULL,
    engine_version text NOT NULL,
    evidence jsonb NOT NULL,
    result jsonb NOT NULL,
    FOREIGN KEY (application_id, candidate_id, vacancy_id) REFERENCES applications(id, candidate_id, vacancy_id),
    FOREIGN KEY (cv_id, candidate_id, cv_version) REFERENCES cv_versions(id, candidate_id, version),
    FOREIGN KEY (vacancy_id, vacancy_version) REFERENCES vacancy_versions(vacancy_id, version)
);
CREATE TABLE request_receipts (
    actor_id bigint NOT NULL REFERENCES actors(id),
    operation text NOT NULL,
    request_key text NOT NULL,
    fingerprint text NOT NULL,
    application_id bigint NOT NULL REFERENCES applications(id),
    PRIMARY KEY (actor_id, operation, request_key)
);
CREATE TABLE work_items (
    id bigint PRIMARY KEY,
    application_id bigint NOT NULL REFERENCES applications(id),
    input_key text NOT NULL UNIQUE,
    input_snapshot jsonb NOT NULL,
    attempt integer NOT NULL DEFAULT 0 CHECK (attempt >= 0),
    claim_token text,
    state text NOT NULL CHECK (state IN ('pending','running','done','discarded')),
    result jsonb
);
