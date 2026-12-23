# R9 engineering changes

## Application changes

| File | Change | Verification |
| --- | --- | --- |
| backend/app/Http/Controllers/SessionAuthController.php | Recheck verified email on the freshly locked account before profile update. | Static independent review. PHP execution unavailable. |
| web/src/AccountProfile.tsx | Abort pending save/reload on unmount or identity change and ignore aborted results. | Client helper tests and static review. Component/browser race tests remain pending. |
| web/src/authClient.ts | Prevent an aborted 401 response from expiring a newer session. | Synthetic client tests passed. |
| web/tests/auth.test.mjs | Add signal propagation and stale 401 tests. | Passed in the frontend suite. |

The candidate profile endpoint still uses demo identity. No authenticated ownership mapping, grant, membership or lifecycle schema was invented. No code activated platform permissions.

## Reviewed and retained

The ordinary review status list already excludes rejected and withdrawn applications. A temporary proposed change to exclude declined was reverted during review because approved requirements distinguish decline and rejection. No final changes remain in ApplicationAccess or its PHP test. The independent review confirmed this distinction against SRS §5.6 and US-050. Any broader access-policy change requires explicit authority.

## Limits

The lock recheck does not provide account suspension generation or independent candidate ownership. Client cancellation cannot undo a server write already received. PHP lint and PHPUnit were unavailable on the host. No backend execution or database access occurred.
