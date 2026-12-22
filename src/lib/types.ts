export type AgeRange = '13-15' | '16-18' | '19-22' | '23+' | 'prefer-not-to-say';

export type EducationLevel =
  | 'middle-school'
  | 'high-school'
  | 'undergraduate'
  | 'graduate'
  | 'self-learner'
  | 'educator';

export type WorkStyle = 'creating' | 'building' | 'researching' | 'performing' | 'solving';
export type WorkEnvironment = 'studio' | 'lab' | 'outdoors' | 'software' | 'community';

export interface ProfileRecord {
  ownerId: string;
  fullName: string;
  email: string;
  ageRange: AgeRange;
  educationLevel: EducationLevel;
  location?: string;
  bio?: string;
  interests: string[];
  role: 'student';
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface DiscoveryResponseRecord {
  ownerId: string;
  activities: string[];
  subjects: string[];
  workStyle: WorkStyle;
  desiredSkills: string[];
  workEnvironment: WorkEnvironment;
  recommendedCategories: string[];
  recommendedPaths: string[];
  completedAt?: unknown;
  updatedAt?: unknown;
}

export interface EnrollmentRecord {
  id: string;
  ownerId: string;
  pathId: string;
  pathTitle: string;
  completedLessonIds: string[];
  progressPercent: number;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type ResourceType = 'Guide' | 'Course' | 'Video' | 'Tool' | 'Article' | 'Path';

export interface SavedResourceRecord {
  id: string;
  ownerId: string;
  resourceKey: string;
  title: string;
  categorySlug: string;
  url: string;
  resourceType: ResourceType;
  createdAt?: unknown;
}

export interface SavedOpportunityRecord {
  id: string;
  ownerId: string;
  opportunityId: string;
  title: string;
  type: string;
  createdAt?: unknown;
}

export type MentorStatus = 'pending' | 'approved' | 'rejected';

export interface MentorRecord {
  id: string;
  ownerId: string;
  displayName: string;
  roleTitle: string;
  expertise: string;
  categories: string[];
  experience: string;
  guidanceAreas: string;
  availability: string;
  status: MentorStatus;
  isDemo: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type RequestStatus = 'pending' | 'accepted' | 'declined' | 'cancelled';

export interface MentorshipRequestRecord {
  id: string;
  studentId: string;
  studentName: string;
  mentorId: string;
  mentorOwnerId: string;
  mentorName: string;
  topic: string;
  message: string;
  status: RequestStatus;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type OpportunityType =
  | 'Scholarship'
  | 'Internship'
  | 'Course'
  | 'Hackathon'
  | 'Workshop'
  | 'Competition'
  | 'Mentorship'
  | 'Event';

export type VerificationStatus = 'Verified' | 'Demonstration Placeholder' | 'Pending Review';

export interface OpportunityRecord {
  id: string;
  title: string;
  description: string;
  type: OpportunityType;
  categorySlug: string;
  eligibility: string;
  provider: string;
  applicationLink: string;
  deadline: string;
  verificationStatus: VerificationStatus;
  published: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type EventFormat = 'Online' | 'In Person' | 'Hybrid';

export interface EventRecord {
  id: string;
  title: string;
  description: string;
  dateLabel: string;
  format: EventFormat;
  categorySlug: string;
  isDemo: boolean;
  published: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface PlatformSettingsRecord {
  heroHeadline: string;
  heroSubtext: string;
  impactStudentsLabel: string;
  impactMentorsLabel: string;
  impactPathsLabel: string;
  impactOpportunitiesLabel: string;
  impactDisclaimer: string;
  updatedAt?: unknown;
}

export interface ContactMessageRecord {
  id: string;
  ownerId: string;
  senderName: string;
  senderEmail: string;
  subject: string;
  message: string;
  createdAt?: unknown;
}

export type CategoryCluster = 'Technology & Science' | 'Creative & Media' | 'Leadership & Field';

export interface CategoryResource {
  key: string;
  title: string;
  type: ResourceType;
  description: string;
  url: string;
  note: string;
}

export interface InterestCategory {
  slug: string;
  index: string;
  name: string;
  cluster: CategoryCluster;
  shortDescription: string;
  overview: string;
  image?: string;
  imagePosition?: string;
  artTone: 'forest' | 'pine' | 'sage' | 'alabaster' | 'moss';
  artMotif: string;
  skills: string[];
  resources: CategoryResource[];
  projects: string[];
  careers: string[];
  relatedPathSlug?: string;
}

export interface LessonItem {
  id: string;
  title: string;
  description: string;
  resourceLabel: string;
  resourceUrl: string;
  duration: string;
}

export interface LearningStage {
  number: number;
  title: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  description: string;
  projectIdea: string;
  lessons: LessonItem[];
}

export interface LearningPath {
  slug: string;
  title: string;
  categorySlug: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  durationLabel: string;
  summary: string;
  image?: string;
  artTone: 'forest' | 'pine' | 'sage' | 'alabaster' | 'moss';
  stages: LearningStage[];
}
