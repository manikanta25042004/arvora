# ARVORA Security Specification & Invariants

## 1. Data Invariants
1. A student profile at `/profiles/{userId}` can only be read, created, or updated by its owner (`request.auth.uid == userId`) or a verified admin. Role escalation (`role != 'student'`) is blocked.
2. A student discovery response at `/discoveryResponses/{userId}` belongs exclusively to `userId` and cannot be read or listed by other students.
3. Enrollments (`/enrollments/{enrollmentId}`), saved resources (`/savedResources/{resourceId}`), and saved opportunities (`/savedOpportunities/{saveId}`) enforce `ownerId == request.auth.uid` on both writes and list queries.
4. Mentor records (`/mentors/{mentorId}`) never store private contact details (email, phone, address). Applicants can only create with `status == 'pending'`. Public listing strictly requires `resource.data.status == 'approved'`. Only verified admins can approve or reject mentors.
5. Mentorship requests (`/mentorshipRequests/{requestId}`) are strictly readable by the requesting student, the target mentor owner, or an admin. Terminal states (`declined`, `cancelled`) block subsequent non-admin edits.
6. Opportunities, events, and platform settings are publicly readable only when published (`published == true`) and writable strictly by verified admins.
7. Admin authorization checks `request.auth.token.email_verified == true` for the bootstrapped admin email (`eeramallamanikantagoud@gmail.com`) or membership in `/admins/{uid}`.

## 2. The "Dirty Dozen" Adversarial Payloads
1. Profile privilege escalation: `{ ownerId: "u1", role: "admin", ... }` -> DENIED
2. Profile shadow field injection: `{ ownerId: "u1", isVerified: true, ... }` -> DENIED
3. Cross-user profile read: `u2` reading `/profiles/u1` -> DENIED
4. Unfiltered list query on `/profiles` by non-admin -> DENIED
5. Unverified admin email spoof: `email: "eeramallamanikantagoud@gmail.com", email_verified: false` -> DENIED
6. Self-approved mentor application: `{ status: "approved", ... }` by student -> DENIED
7. Mentor PII injection: `{ email: "secret@example.com", ... }` on `/mentors` -> DENIED
8. Cross-user enrollment list/read: `u2` listing enrollments where `ownerId == "u1"` -> DENIED
9. Resource poisoning: 1.5KB ID string or oversized `bio` (`> 600` chars) -> DENIED
10. Client-forged timestamp: `createdAt: "2020-01-01T00:00:00Z"` instead of `request.time` -> DENIED
11. Editing a cancelled mentorship request by non-admin -> DENIED
12. Student attempting to create or delete `/opportunities/{id}` -> DENIED
