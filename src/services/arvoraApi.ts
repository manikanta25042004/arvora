import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getCountFromServer,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  DEFAULT_PLATFORM_SETTINGS,
  STARTER_EVENTS,
  STARTER_MENTORS,
  STARTER_OPPORTUNITIES,
} from '../data/catalog';
import { db, handleFirestoreError, OperationType, sanitizeDocId } from '../lib/firebase';
import type {
  ContactMessageRecord,
  DiscoveryResponseRecord,
  EnrollmentRecord,
  EventRecord,
  MentorRecord,
  MentorStatus,
  MentorshipRequestRecord,
  OpportunityRecord,
  PlatformSettingsRecord,
  ProfileRecord,
  RequestStatus,
  SavedOpportunityRecord,
  SavedResourceRecord,
} from '../lib/types';

// Platform Settings (public read, admin write)
export async function fetchPlatformSettings(): Promise<PlatformSettingsRecord> {
  const path = 'platformSettings/homepage';
  try {
    const snap = await getDoc(doc(db, 'platformSettings', 'homepage'));
    if (snap.exists()) {
      return snap.data() as PlatformSettingsRecord;
    }
    return DEFAULT_PLATFORM_SETTINGS;
  } catch (error) {
    console.warn('Using default platform settings:', path, error);
    return DEFAULT_PLATFORM_SETTINGS;
  }
}

export async function savePlatformSettings(settings: Omit<PlatformSettingsRecord, 'updatedAt'>): Promise<void> {
  const path = 'platformSettings/homepage';
  try {
    await setDoc(doc(db, 'platformSettings', 'homepage'), {
      heroHeadline: settings.heroHeadline.trim().slice(0, 120),
      heroSubtext: settings.heroSubtext.trim().slice(0, 320),
      impactStudentsLabel: settings.impactStudentsLabel.trim().slice(0, 40),
      impactMentorsLabel: settings.impactMentorsLabel.trim().slice(0, 40),
      impactPathsLabel: settings.impactPathsLabel.trim().slice(0, 40),
      impactOpportunitiesLabel: settings.impactOpportunitiesLabel.trim().slice(0, 40),
      impactDisclaimer: settings.impactDisclaimer.trim().slice(0, 240),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

// Profiles (private owner or admin)
export async function fetchProfile(userId: string): Promise<ProfileRecord | null> {
  const path = `profiles/${userId}`;
  try {
    const snap = await getDoc(doc(db, 'profiles', userId));
    return snap.exists() ? (snap.data() as ProfileRecord) : null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function createOrUpdateProfile(
  userId: string,
  payload: Omit<ProfileRecord, 'ownerId' | 'role' | 'createdAt' | 'updatedAt'>,
  isExisting: boolean,
): Promise<void> {
  const path = `profiles/${userId}`;
  try {
    const ref = doc(db, 'profiles', userId);
    const cleaned = {
      fullName: payload.fullName.trim().slice(0, 120),
      ageRange: payload.ageRange,
      educationLevel: payload.educationLevel,
      location: (payload.location || '').trim().slice(0, 120),
      bio: (payload.bio || '').trim().slice(0, 600),
      interests: payload.interests.slice(0, 14),
    };
    if (isExisting) {
      await updateDoc(ref, {
        ...cleaned,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        ownerId: userId,
        email: payload.email.trim().slice(0, 180),
        role: 'student',
        ...cleaned,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, isExisting ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function fetchAllProfilesAdmin(): Promise<ProfileRecord[]> {
  const path = 'profiles';
  try {
    const snap = await getDocs(query(collection(db, path), limit(100)));
    return snap.docs.map((d) => d.data() as ProfileRecord);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

// Discovery Responses
export async function fetchDiscoveryResponse(userId: string): Promise<DiscoveryResponseRecord | null> {
  const path = `discoveryResponses/${userId}`;
  try {
    const snap = await getDoc(doc(db, 'discoveryResponses', userId));
    return snap.exists() ? (snap.data() as DiscoveryResponseRecord) : null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveDiscoveryResponse(
  userId: string,
  payload: Omit<DiscoveryResponseRecord, 'ownerId' | 'completedAt' | 'updatedAt'>,
): Promise<void> {
  const path = `discoveryResponses/${userId}`;
  try {
    const ref = doc(db, 'discoveryResponses', userId);
    const existing = await getDoc(ref);
    const body = {
      activities: payload.activities.slice(0, 10),
      subjects: payload.subjects.slice(0, 10),
      workStyle: payload.workStyle,
      desiredSkills: payload.desiredSkills.slice(0, 10),
      workEnvironment: payload.workEnvironment,
      recommendedCategories: payload.recommendedCategories.slice(0, 6),
      recommendedPaths: payload.recommendedPaths.slice(0, 6),
      completedAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    if (existing.exists()) {
      await updateDoc(ref, body);
    } else {
      await setDoc(ref, { ownerId: userId, ...body });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

// Enrollments & Learning Progress
export async function fetchUserEnrollments(userId: string): Promise<EnrollmentRecord[]> {
  const path = 'enrollments';
  try {
    const q = query(collection(db, path), where('ownerId', '==', userId), limit(40));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<EnrollmentRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function enrollInPath(userId: string, pathId: string, pathTitle: string): Promise<EnrollmentRecord> {
  const id = sanitizeDocId(`${userId}_${pathId}`);
  const path = `enrollments/${id}`;
  try {
    const ref = doc(db, 'enrollments', id);
    const existing = await getDoc(ref);
    if (existing.exists()) {
      return { id, ...(existing.data() as Omit<EnrollmentRecord, 'id'>) };
    }
    const record = {
      ownerId: userId,
      pathId: sanitizeDocId(pathId).slice(0, 80),
      pathTitle: pathTitle.trim().slice(0, 120),
      completedLessonIds: [] as string[],
      progressPercent: 0,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    await setDoc(ref, record);
    return {
      id,
      ownerId: userId,
      pathId: record.pathId,
      pathTitle: record.pathTitle,
      completedLessonIds: [],
      progressPercent: 0,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateEnrollmentProgress(
  enrollmentId: string,
  completedLessonIds: string[],
  totalLessons: number,
): Promise<number> {
  const bounded = Array.from(new Set(completedLessonIds)).slice(0, 100);
  const progressPercent = totalLessons > 0 ? Math.min(100, Math.round((bounded.length / totalLessons) * 100)) : 0;
  const path = `enrollments/${enrollmentId}`;
  try {
    await updateDoc(doc(db, 'enrollments', enrollmentId), {
      completedLessonIds: bounded,
      progressPercent,
      updatedAt: serverTimestamp(),
    });
    return progressPercent;
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

// Saved Resources
export async function fetchSavedResources(userId: string): Promise<SavedResourceRecord[]> {
  const path = 'savedResources';
  try {
    const q = query(collection(db, path), where('ownerId', '==', userId), limit(60));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<SavedResourceRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveResourceItem(
  userId: string,
  item: Omit<SavedResourceRecord, 'id' | 'ownerId' | 'createdAt'>,
): Promise<void> {
  const key = sanitizeDocId(item.resourceKey).slice(0, 100);
  const id = sanitizeDocId(`${userId}_${key}`);
  const path = `savedResources/${id}`;
  try {
    await setDoc(doc(db, 'savedResources', id), {
      ownerId: userId,
      resourceKey: key,
      title: item.title.trim().slice(0, 160),
      categorySlug: item.categorySlug.trim().slice(0, 80),
      url: item.url.trim().slice(0, 300),
      resourceType: item.resourceType,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function removeSavedResource(resourceId: string): Promise<void> {
  const path = `savedResources/${resourceId}`;
  try {
    await deleteDoc(doc(db, 'savedResources', resourceId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// Saved Opportunities
export async function fetchSavedOpportunities(userId: string): Promise<SavedOpportunityRecord[]> {
  const path = 'savedOpportunities';
  try {
    const q = query(collection(db, path), where('ownerId', '==', userId), limit(60));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<SavedOpportunityRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveOpportunityItem(
  userId: string,
  opportunityId: string,
  title: string,
  type: string,
): Promise<void> {
  const cleanOppId = sanitizeDocId(opportunityId);
  const id = sanitizeDocId(`${userId}_${cleanOppId}`);
  const path = `savedOpportunities/${id}`;
  try {
    await setDoc(doc(db, 'savedOpportunities', id), {
      ownerId: userId,
      opportunityId: cleanOppId,
      title: title.trim().slice(0, 160),
      type: type.trim().slice(0, 40),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function removeSavedOpportunity(saveId: string): Promise<void> {
  const path = `savedOpportunities/${saveId}`;
  try {
    await deleteDoc(doc(db, 'savedOpportunities', saveId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// Mentors
export async function fetchApprovedMentors(): Promise<MentorRecord[]> {
  const path = 'mentors';
  try {
    const q = query(collection(db, path), where('status', '==', 'approved'), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<MentorRecord, 'id'>) }));
  } catch (error) {
    console.warn('Could not load live mentors:', error);
    return [];
  }
}

export async function fetchAllMentorsAdmin(): Promise<MentorRecord[]> {
  const path = 'mentors';
  try {
    const snap = await getDocs(query(collection(db, path), limit(100)));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<MentorRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function submitMentorApplication(
  userId: string,
  payload: Omit<MentorRecord, 'id' | 'ownerId' | 'status' | 'isDemo' | 'createdAt' | 'updatedAt'>,
): Promise<void> {
  const path = 'mentors';
  try {
    await addDoc(collection(db, path), {
      ownerId: userId,
      displayName: payload.displayName.trim().slice(0, 100),
      roleTitle: payload.roleTitle.trim().slice(0, 120),
      expertise: payload.expertise.trim().slice(0, 160),
      categories: payload.categories.slice(0, 5),
      experience: payload.experience.trim().slice(0, 800),
      guidanceAreas: payload.guidanceAreas.trim().slice(0, 300),
      availability: payload.availability.trim().slice(0, 120),
      status: 'pending',
      isDemo: false,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateMentorStatusAdmin(mentorId: string, status: MentorStatus): Promise<void> {
  const path = `mentors/${mentorId}`;
  try {
    await updateDoc(doc(db, 'mentors', mentorId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteMentorAdmin(mentorId: string): Promise<void> {
  const path = `mentors/${mentorId}`;
  try {
    await deleteDoc(doc(db, 'mentors', mentorId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// Mentorship Requests
export async function fetchStudentRequests(userId: string): Promise<MentorshipRequestRecord[]> {
  const path = 'mentorshipRequests';
  try {
    const q = query(collection(db, path), where('studentId', '==', userId), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<MentorshipRequestRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchAllRequestsAdmin(): Promise<MentorshipRequestRecord[]> {
  const path = 'mentorshipRequests';
  try {
    const snap = await getDocs(query(collection(db, path), limit(100)));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<MentorshipRequestRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createMentorshipRequest(payload: {
  studentId: string;
  studentName: string;
  mentorId: string;
  mentorOwnerId: string;
  mentorName: string;
  topic: string;
  message: string;
}): Promise<void> {
  const path = 'mentorshipRequests';
  try {
    await addDoc(collection(db, path), {
      studentId: payload.studentId,
      studentName: payload.studentName.trim().slice(0, 120),
      mentorId: sanitizeDocId(payload.mentorId),
      mentorOwnerId: sanitizeDocId(payload.mentorOwnerId),
      mentorName: payload.mentorName.trim().slice(0, 120),
      topic: payload.topic.trim().slice(0, 140),
      message: payload.message.trim().slice(0, 800),
      status: 'pending',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateMentorshipRequestStatus(requestId: string, status: RequestStatus): Promise<void> {
  const path = `mentorshipRequests/${requestId}`;
  try {
    await updateDoc(doc(db, 'mentorshipRequests', requestId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

// Opportunities
export async function fetchPublishedOpportunities(): Promise<OpportunityRecord[]> {
  const path = 'opportunities';
  try {
    const q = query(collection(db, path), where('published', '==', true), limit(80));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<OpportunityRecord, 'id'>) }));
  } catch (error) {
    console.warn('Could not load live opportunities:', error);
    return [];
  }
}

export async function fetchAllOpportunitiesAdmin(): Promise<OpportunityRecord[]> {
  const path = 'opportunities';
  try {
    const snap = await getDocs(query(collection(db, path), limit(100)));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<OpportunityRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createOpportunityAdmin(
  payload: Omit<OpportunityRecord, 'id' | 'createdAt' | 'updatedAt'>,
): Promise<void> {
  const path = 'opportunities';
  try {
    await addDoc(collection(db, path), {
      title: payload.title.trim().slice(0, 160),
      description: payload.description.trim().slice(0, 1000),
      type: payload.type,
      categorySlug: payload.categorySlug.trim().slice(0, 80),
      eligibility: payload.eligibility.trim().slice(0, 200),
      provider: payload.provider.trim().slice(0, 140),
      applicationLink: payload.applicationLink.trim().slice(0, 300),
      deadline: payload.deadline.trim().slice(0, 60),
      verificationStatus: payload.verificationStatus,
      published: payload.published,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateOpportunityAdmin(
  id: string,
  payload: Partial<Omit<OpportunityRecord, 'id' | 'createdAt' | 'updatedAt'>>,
): Promise<void> {
  const path = `opportunities/${id}`;
  try {
    await updateDoc(doc(db, 'opportunities', id), {
      ...payload,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteOpportunityAdmin(id: string): Promise<void> {
  const path = `opportunities/${id}`;
  try {
    await deleteDoc(doc(db, 'opportunities', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// Events
export async function fetchPublishedEvents(): Promise<EventRecord[]> {
  const path = 'events';
  try {
    const q = query(collection(db, path), where('published', '==', true), limit(40));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<EventRecord, 'id'>) }));
  } catch (error) {
    console.warn('Could not load live events:', error);
    return [];
  }
}

export async function fetchAllEventsAdmin(): Promise<EventRecord[]> {
  const path = 'events';
  try {
    const snap = await getDocs(query(collection(db, path), limit(100)));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<EventRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createEventAdmin(payload: Omit<EventRecord, 'id' | 'createdAt' | 'updatedAt'>): Promise<void> {
  const path = 'events';
  try {
    await addDoc(collection(db, path), {
      title: payload.title.trim().slice(0, 160),
      description: payload.description.trim().slice(0, 800),
      dateLabel: payload.dateLabel.trim().slice(0, 80),
      format: payload.format,
      categorySlug: payload.categorySlug.trim().slice(0, 80),
      isDemo: payload.isDemo,
      published: payload.published,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteEventAdmin(id: string): Promise<void> {
  const path = `events/${id}`;
  try {
    await deleteDoc(doc(db, 'events', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// Contact Messages
export async function submitContactMessage(
  ownerId: string,
  payload: { senderName: string; senderEmail: string; subject: string; message: string },
): Promise<void> {
  const path = 'contactMessages';
  try {
    await addDoc(collection(db, path), {
      ownerId,
      senderName: payload.senderName.trim().slice(0, 100),
      senderEmail: payload.senderEmail.trim().slice(0, 180),
      subject: payload.subject.trim().slice(0, 140),
      message: payload.message.trim().slice(0, 1000),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchContactMessagesAdmin(): Promise<ContactMessageRecord[]> {
  const path = 'contactMessages';
  try {
    const snap = await getDocs(query(collection(db, path), orderBy('createdAt', 'desc'), limit(50)));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ContactMessageRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function deleteContactMessageAdmin(id: string): Promise<void> {
  const path = `contactMessages/${id}`;
  try {
    await deleteDoc(doc(db, 'contactMessages', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// Admin Dashboard KPI Counts
export async function fetchAdminCounts(): Promise<{
  students: number;
  mentors: number;
  pendingMentors: number;
  opportunities: number;
  events: number;
  requests: number;
}> {
  try {
    const [studentsSnap, mentorsSnap, pendingSnap, oppsSnap, evtsSnap, reqsSnap] = await Promise.all([
      getCountFromServer(collection(db, 'profiles')),
      getCountFromServer(query(collection(db, 'mentors'), where('status', '==', 'approved'))),
      getCountFromServer(query(collection(db, 'mentors'), where('status', '==', 'pending'))),
      getCountFromServer(collection(db, 'opportunities')),
      getCountFromServer(collection(db, 'events')),
      getCountFromServer(collection(db, 'mentorshipRequests')),
    ]);
    return {
      students: studentsSnap.data().count,
      mentors: mentorsSnap.data().count,
      pendingMentors: pendingSnap.data().count,
      opportunities: oppsSnap.data().count,
      events: evtsSnap.data().count,
      requests: reqsSnap.data().count,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'adminCounts');
  }
}

// One-click idempotent starter catalog seed (explicit admin action only, <= 12 docs)
export async function seedStarterCatalogAdmin(): Promise<void> {
  const batch = writeBatch(db);
  for (const opp of STARTER_OPPORTUNITIES) {
    const { id, ...rest } = opp;
    batch.set(doc(db, 'opportunities', id), {
      ...rest,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }
  for (const evt of STARTER_EVENTS) {
    const { id, ...rest } = evt;
    batch.set(doc(db, 'events', id), {
      ...rest,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }
  for (const mentor of STARTER_MENTORS) {
    const { id, ...rest } = mentor;
    batch.set(doc(db, 'mentors', id), {
      ...rest,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }
  batch.set(doc(db, 'platformSettings', 'homepage'), {
    ...DEFAULT_PLATFORM_SETTINGS,
    updatedAt: serverTimestamp(),
  });
  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'seedStarterCatalog');
  }
}
