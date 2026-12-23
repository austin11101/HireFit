<?php

namespace App\Services;

/**
 * Application-scoped access for the existing demo roles.
 * This does not grant access to CV bytes, retained records or sharing grants.
 */
final class ApplicationAccess
{
    public static function reviewableStates(): array
    {
        return ['submitted', 'under_review', 'shortlisted', 'offered', 'accepted', 'offer_expired'];
    }

    public static function mayReview(object $actor, object $application): bool
    {
        return ($actor->role ?? null) === 'recruiter'
            && (bool) ($actor->can_review_applications ?? false)
            && isset($actor->organisation_id, $application->organisation_id)
            && (string) $actor->organisation_id === (string) $application->organisation_id
            && in_array($application->status ?? null, self::reviewableStates(), true);
    }

    public static function mayReadOwned(object $actor, object $application): bool
    {
        return ($actor->role ?? null) === 'candidate'
            && isset($actor->id, $application->candidate_id)
            && (string) $actor->id === (string) $application->candidate_id;
    }
}
