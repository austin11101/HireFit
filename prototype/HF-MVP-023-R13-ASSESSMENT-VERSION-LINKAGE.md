# R13 assessment version linkage

**Proposed design, pending independent approval.** FR-032, FR-109, FR-128, FR-139, FR-150, US-049/050 and PO-PACK-01/02 govern ownership and provenance. Preserve scoring configuration and engine versions and approved matching weights.

## Application context

Bind application to candidate profile and organisation/vacancy using composite keys. Bind CV version to its CV library and candidate owner. Append application CV evidence only for an owned version; submission may have no CV. Before assessment, lock application and evidence, verify validated state and other prerequisites. Bind assessment to the exact application, candidate, organisation, vacancy, CV version and vacancy version through matching composite unique keys and foreign keys. A valid CV from another candidate or vacancy version from another tenant must fail.

Store immutable source snapshot, scoring configuration version, engine version, result and version number. Unique application/version prevents duplicate versions. A reassessment inserts a new row with same-application predecessor reference, never overwrites or reassigns a historical record. Restrict update/delete at the application role and service boundary. Lock application before allocating the next version. Retain supporting evidence and exact version references.

## Separate candidate-initiated context

Owned or explicitly authorised shared job descriptions are permitted under DB2-OD-020. The application-only R12 assessment design does not yet cover this path. Propose an explicit context discriminator and separately bound candidate, CV version, job-description version and ownership or valid sharing authority. Do not use a nullable polymorphic ID alone. Enforce exactly one context and owner-consistent references. Recheck sharing authority on access and assessment creation. Preserve historical provenance without granting ongoing access. Exact table and FK representation is blocked pending inventory and technical review.

## Challenges and access

Append challenge, reviewer decision, outcome and notification history. A changed result gets a new assessment version linked to the challenged assessment and challenge; same-context composite constraints must prevent reassignment. Challenge alone does not change application status. The R12 proposed challenge/predecessor cycle requires ordered constraint installation or a separate outcome association; finalize before execution approval.

Recheck current membership and application lifecycle on each direct and indirect read. Withdrawal revokes ordinary recruiter use immediately. Final rejection revokes ordinary recruiter assessment access. Exceptional audit/legal access requires independent authorization. Candidate summary is limited to approved fields and separate retention/account policy. Vacancy closure alone does not revoke active review. Reapplication creates a new application and never reuses the old assessment.

## Verification

Test mismatched owner, CV, vacancy and context references; unvalidated CV; concurrent version allocation; later CV and vacancy edits; challenge outcomes and reassessment; withdrawn/rejected direct and file access; revoked sharing; and historical immutability. These are planned tests requiring separate isolated schema and application execution.
