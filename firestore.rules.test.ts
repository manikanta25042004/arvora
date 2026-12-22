/**
 * ARVORA Firestore Security Rules Verification Spec
 * Documents the 12 adversarial payloads from security_spec.md.
 * Run against the Firebase Emulator Suite when @firebase/rules-unit-testing is configured.
 */

export const DIRTY_DOZEN_CASES = [
  { name: 'Profile privilege escalation (role: admin)', expected: 'PERMISSION_DENIED' },
  { name: 'Profile shadow field injection (isVerified: true)', expected: 'PERMISSION_DENIED' },
  { name: 'Cross-user profile read (u2 -> /profiles/u1)', expected: 'PERMISSION_DENIED' },
  { name: 'Unfiltered list query on /profiles by student', expected: 'PERMISSION_DENIED' },
  { name: 'Unverified admin email spoof', expected: 'PERMISSION_DENIED' },
  { name: 'Self-approved mentor application (status: approved)', expected: 'PERMISSION_DENIED' },
  { name: 'Mentor PII injection (email field on /mentors)', expected: 'PERMISSION_DENIED' },
  { name: 'Cross-user enrollment read/list', expected: 'PERMISSION_DENIED' },
  { name: 'Oversized bio/ID resource poisoning', expected: 'PERMISSION_DENIED' },
  { name: 'Client-forged createdAt timestamp', expected: 'PERMISSION_DENIED' },
  { name: 'Editing cancelled mentorship request by student', expected: 'PERMISSION_DENIED' },
  { name: 'Student attempting to write /opportunities', expected: 'PERMISSION_DENIED' },
] as const;
