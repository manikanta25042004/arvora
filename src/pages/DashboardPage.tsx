import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, LogOut, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getCategoryBySlug, getPathBySlug, INTEREST_CATEGORIES } from '../data/catalog';
import type {
  AgeRange,
  DiscoveryResponseRecord,
  EducationLevel,
  EnrollmentRecord,
  MentorshipRequestRecord,
  SavedOpportunityRecord,
  SavedResourceRecord,
} from '../lib/types';
import {
  createOrUpdateProfile,
  fetchDiscoveryResponse,
  fetchSavedOpportunities,
  fetchSavedResources,
  fetchStudentRequests,
  fetchUserEnrollments,
  removeSavedOpportunity,
  removeSavedResource,
  updateMentorshipRequestStatus,
} from '../services/arvoraApi';

export const DashboardPage: React.FC = () => {
  const { authReady, user, profile, isAdmin, openAuthModal, logout, refreshProfile } = useAuth();
  const [enrollments, setEnrollments] = useState<EnrollmentRecord[]>([]);
  const [discovery, setDiscovery] = useState<DiscoveryResponseRecord | null>(null);
  const [savedResources, setSavedResources] = useState<SavedResourceRecord[]>([]);
  const [savedOpportunities, setSavedOpportunities] = useState<SavedOpportunityRecord[]>([]);
  const [requests, setRequests] = useState<MentorshipRequestRecord[]>([]);
  const [loading, setLoading] = useState(true);

  // Profile editor state
  const [fullName, setFullName] = useState('');
  const [ageRange, setAgeRange] = useState<AgeRange>('16-18');
  const [educationLevel, setEducationLevel] = useState<EducationLevel>('high-school');
  const [location, setLocation] = useState('');
  const [bio, setBio] = useState('');
  const [interests, setInterests] = useState<string[]>([]);
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');

  const loadData = useCallback(async () => {
    if (!user || !user.emailVerified) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const [enr, disc, res, opp, req] = await Promise.all([
        fetchUserEnrollments(user.uid),
        fetchDiscoveryResponse(user.uid),
        fetchSavedResources(user.uid),
        fetchSavedOpportunities(user.uid),
        fetchStudentRequests(user.uid),
      ]);
      setEnrollments(enr);
      setDiscovery(disc);
      setSavedResources(res);
      setSavedOpportunities(opp);
      setRequests(req);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  useEffect(() => {
    if (profile) {
      setFullName(profile.fullName);
      setAgeRange(profile.ageRange);
      setEducationLevel(profile.educationLevel);
      setLocation(profile.location || '');
      setBio(profile.bio || '');
      setInterests(profile.interests || []);
    }
  }, [profile]);

  if (!authReady) {
    return (
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-24">
        <div className="h-48 bg-[#F1EBD9] rounded-3xl animate-pulse" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-xl mx-auto px-5 sm:px-8 py-24 text-center space-y-5">
        <h1 className="text-3xl font-bold text-[#3B2366]">Sign in to open your student dashboard.</h1>
        <p className="text-sm text-[#5E5570] leading-relaxed">
          Track learning path progress, save resources and opportunities, view discovery suggestions, and manage mentorship requests privately.
        </p>
        <button
          type="button"
          onClick={() => openAuthModal('signin')}
          className="px-6 py-3 rounded-full bg-[#3B2366] text-white text-sm font-semibold hover:bg-[#2563B8]"
        >
          Sign in / Register
        </button>
      </div>
    );
  }

  if (!user.emailVerified) {
    return (
      <div className="max-w-xl mx-auto px-5 sm:px-8 py-24 text-center space-y-5">
        <h1 className="text-3xl font-bold text-[#3B2366]">Verify your email to continue.</h1>
        <p className="text-sm text-[#5E5570] leading-relaxed">
          To protect student accounts, ARVORA requires a verified email address before reading or saving private profile and progress records.
        </p>
        <button
          type="button"
          onClick={() => logout()}
          className="px-5 py-2.5 rounded-full border border-[#E0D6BF] text-sm font-semibold text-[#3B2366]"
        >
          Sign out
        </button>
      </div>
    );
  }

  const toggleInterest = (slug: string) => {
    setInterests((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : prev.length < 14 ? [...prev, slug] : prev));
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveState('saving');
    try {
      await createOrUpdateProfile(
        user.uid,
        {
          fullName: fullName || user.displayName || 'ARVORA Learner',
          email: user.email || '',
          ageRange,
          educationLevel,
          location,
          bio,
          interests,
        },
        Boolean(profile),
      );
      await refreshProfile();
      setSaveState('saved');
    } catch {
      setSaveState('error');
    }
  };

  const handleCancelRequest = async (reqId: string) => {
    await updateMentorshipRequestStatus(reqId, 'cancelled');
    setRequests((prev) => prev.map((r) => (r.id === reqId ? { ...r, status: 'cancelled' } : r)));
  };

  const completedLessonsTotal = enrollments.reduce((sum, e) => sum + e.completedLessonIds.length, 0);

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E0D6BF]">
        <div className="space-y-2">
          <p className="text-xs font-medium text-[#2563B8]">Student Dashboard</p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#3B2366]">
            Welcome, {profile?.fullName || user.displayName || 'Learner'}.
          </h1>
          <p className="text-sm text-[#5E5570]">{user.email}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {isAdmin && (
            <Link
              to="/admin"
              className="px-5 py-2.5 rounded-full bg-[#6CE09C] text-[#3B2366] text-xs font-semibold hover:bg-[#8CEBB3]"
            >
              Open Admin Dashboard
            </Link>
          )}
          <button
            type="button"
            onClick={() => logout()}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#E0D6BF] bg-white text-xs font-semibold text-[#3B2366] hover:bg-[#F1EBD9]"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign out</span>
          </button>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          { label: 'Selected Interests', value: profile?.interests.length || 0 },
          { label: 'Enrolled Paths', value: enrollments.length },
          { label: 'Completed Lessons', value: completedLessonsTotal },
          { label: 'Saved Items', value: savedResources.length + savedOpportunities.length },
        ].map((stat) => (
          <div key={stat.label} className="bg-white border border-[#E0D6BF] rounded-2xl p-5">
            <p className="text-3xl font-bold text-[#3B2366] tabular-nums">{stat.value}</p>
            <p className="text-xs text-[#5E5570] mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left column: Learning progress, saved, discovery */}
        <div className="lg:col-span-7 space-y-8">
          <section className="bg-white border border-[#E0D6BF] rounded-3xl p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#3B2366]">Learning progress</h2>
              <Link to="/paths" className="text-xs font-semibold text-[#2563B8]">Browse paths →</Link>
            </div>
            {loading ? (
              <div className="h-24 bg-[#F1EBD9] rounded-xl animate-pulse" />
            ) : enrollments.length === 0 ? (
              <p className="text-sm text-[#5E5570]">
                You have not enrolled in any learning paths yet. Pick a roadmap like Python Developer to start checking off lessons.
              </p>
            ) : (
              <div className="space-y-4">
                {enrollments.map((enr) => (
                  <Link
                    key={enr.id}
                    to={`/paths/${enr.pathId}`}
                    className="block p-4 rounded-2xl bg-[#FAF6EC] border border-[#E0D6BF] hover:border-[#2563B8] transition-colors space-y-2"
                  >
                    <div className="flex items-center justify-between text-sm font-semibold text-[#3B2366]">
                      <span>{enr.pathTitle}</span>
                      <span className="tabular-nums text-[#2563B8]">{enr.progressPercent}%</span>
                    </div>
                    <div className="h-1.5 bg-[#E0D6BF] rounded-full overflow-hidden">
                      <div className="h-full bg-[#2563B8]" style={{ width: `${enr.progressPercent}%` }} />
                    </div>
                    <p className="text-xs text-[#5E5570] tabular-nums">
                      {enr.completedLessonIds.length} lessons completed
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </section>

          <section className="bg-white border border-[#E0D6BF] rounded-3xl p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#3B2366]">Recommended from discovery</h2>
              <Link to="/discover" className="text-xs font-semibold text-[#2563B8]">
                {discovery ? 'Retake guide →' : 'Take discovery →'}
              </Link>
            </div>
            {!discovery ? (
              <p className="text-sm text-[#5E5570]">
                Complete our five-step rule-based Interest Discovery guide to save tailored starting recommendations here.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {discovery.recommendedPaths.map((slug) => {
                  const p = getPathBySlug(slug);
                  if (!p) return null;
                  return (
                    <Link
                      key={slug}
                      to={`/paths/${slug}`}
                      className="p-4 rounded-2xl bg-[#FAF6EC] border border-[#E0D6BF] hover:border-[#2563B8]"
                    >
                      <p className="text-xs text-[#5E5570]">{p.level}</p>
                      <p className="text-sm font-bold text-[#3B2366] mt-0.5">{p.title}</p>
                    </Link>
                  );
                })}
              </div>
            )}
          </section>

          <section className="bg-white border border-[#E0D6BF] rounded-3xl p-6 sm:p-8 space-y-5">
            <h2 className="text-xl font-bold text-[#3B2366]">Saved resources & opportunities</h2>
            {savedResources.length === 0 && savedOpportunities.length === 0 ? (
              <p className="text-sm text-[#5E5570]">
                Bookmark guides inside any interest category or save opportunities to revisit them later.
              </p>
            ) : (
              <div className="divide-y divide-[#F1EBD9]">
                {savedResources.map((item) => (
                  <div key={item.id} className="py-3 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs text-[#5E5570]">Resource · {item.resourceType}</p>
                      <Link to={`/interests/${item.categorySlug}`} className="text-sm font-semibold text-[#3B2366] hover:text-[#2563B8]">
                        {item.title}
                      </Link>
                    </div>
                    <button
                      type="button"
                      aria-label={`Remove ${item.title}`}
                      onClick={async () => {
                        await removeSavedResource(item.id);
                        setSavedResources((prev) => prev.filter((r) => r.id !== item.id));
                      }}
                      className="p-2 text-[#5E5570] hover:text-[#991B1B]"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                {savedOpportunities.map((item) => (
                  <div key={item.id} className="py-3 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs text-[#5E5570]">Opportunity · {item.type}</p>
                      <Link to="/opportunities" className="text-sm font-semibold text-[#3B2366] hover:text-[#2563B8]">
                        {item.title}
                      </Link>
                    </div>
                    <button
                      type="button"
                      aria-label={`Remove ${item.title}`}
                      onClick={async () => {
                        await removeSavedOpportunity(item.id);
                        setSavedOpportunities((prev) => prev.filter((r) => r.id !== item.id));
                      }}
                      className="p-2 text-[#5E5570] hover:text-[#991B1B]"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="bg-white border border-[#E0D6BF] rounded-3xl p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#3B2366]">Mentorship requests</h2>
              <Link to="/mentors" className="text-xs font-semibold text-[#2563B8]">Browse mentors →</Link>
            </div>
            {requests.length === 0 ? (
              <p className="text-sm text-[#5E5570]">No mentorship requests submitted yet.</p>
            ) : (
              <div className="divide-y divide-[#F1EBD9]">
                {requests.map((req) => (
                  <div key={req.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <p className="text-xs text-[#5E5570]">
                        Mentor: {req.mentorName} · Status: {req.status}
                      </p>
                      <p className="text-sm font-semibold text-[#3B2366] mt-0.5">{req.topic}</p>
                    </div>
                    {req.status === 'pending' && (
                      <button
                        type="button"
                        onClick={() => handleCancelRequest(req.id)}
                        className="text-xs font-semibold text-[#991B1B] hover:underline w-fit"
                      >
                        Cancel request
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Right column: Profile & Interests editor */}
        <div className="lg:col-span-5">
          <form onSubmit={handleSaveProfile} className="bg-white border border-[#E0D6BF] rounded-3xl p-6 sm:p-8 space-y-5">
            <div>
              <h2 className="text-xl font-bold text-[#3B2366]">Your profile & interests</h2>
              <p className="text-xs text-[#5E5570] mt-1">Only you and verified administrators can view this profile.</p>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">Full name</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1.5">Age range</label>
                <select
                  value={ageRange}
                  onChange={(e) => setAgeRange(e.target.value as AgeRange)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm"
                >
                  <option value="13-15">13–15</option>
                  <option value="16-18">16–18</option>
                  <option value="19-22">19–22</option>
                  <option value="23+">23+</option>
                  <option value="prefer-not-to-say">Prefer not to say</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5">Education level</label>
                <select
                  value={educationLevel}
                  onChange={(e) => setEducationLevel(e.target.value as EducationLevel)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm"
                >
                  <option value="middle-school">Middle school</option>
                  <option value="high-school">High school</option>
                  <option value="undergraduate">Undergraduate</option>
                  <option value="graduate">Graduate</option>
                  <option value="self-learner">Self-learner</option>
                  <option value="educator">Educator</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">Location (optional)</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="City or region"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">Short learning bio (optional)</label>
              <textarea
                rows={3}
                maxLength={600}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="What would you like to learn this year?"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-2">
                Selected interests ({interests.length} / 14)
              </label>
              <div className="flex flex-wrap gap-1.5">
                {INTEREST_CATEGORIES.map((cat) => {
                  const selected = interests.includes(cat.slug);
                  return (
                    <button
                      key={cat.slug}
                      type="button"
                      onClick={() => toggleInterest(cat.slug)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                        selected
                          ? 'bg-[#3B2366] text-white border-[#3B2366]'
                          : 'bg-[#FAF6EC] text-[#5E5570] border-[#E0D6BF] hover:bg-[#F1EBD9]'
                      }`}
                    >
                      {getCategoryBySlug(cat.slug)?.name}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="flex items-center justify-between pt-2">
              <button
                type="submit"
                disabled={saveState === 'saving'}
                className="px-6 py-2.5 rounded-full bg-[#3B2366] text-white text-sm font-semibold hover:bg-[#2563B8] disabled:opacity-60"
              >
                {saveState === 'saving' ? 'Saving...' : 'Save profile'}
              </button>
              {saveState === 'saved' && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563B8]">
                  <Check className="w-4 h-4" />
                  Saved
                </span>
              )}
              {saveState === 'error' && (
                <span className="text-xs text-[#991B1B]">Save failed</span>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
