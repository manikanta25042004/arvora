import React, { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { INTEREST_CATEGORIES, STARTER_MENTORS } from '../data/catalog';
import type { MentorRecord } from '../lib/types';
import {
  createMentorshipRequest,
  fetchApprovedMentors,
  submitMentorApplication,
} from '../services/arvoraApi';

export const MentorsPage: React.FC = () => {
  const { user, profile, openAuthModal } = useAuth();
  const [mentors, setMentors] = useState<MentorRecord[]>(STARTER_MENTORS as MentorRecord[]);
  const [loading, setLoading] = useState(true);
  const [usingStarter, setUsingStarter] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState('All');

  // Request modal state
  const [selectedMentor, setSelectedMentor] = useState<MentorRecord | null>(null);
  const [reqTopic, setReqTopic] = useState('');
  const [reqMessage, setReqMessage] = useState('');
  const [reqStatus, setReqStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  // Apply modal state
  const [applyOpen, setApplyOpen] = useState(false);
  const [displayName, setDisplayName] = useState('');
  const [roleTitle, setRoleTitle] = useState('');
  const [expertise, setExpertise] = useState('');
  const [applyCategories, setApplyCategories] = useState<string[]>([]);
  const [experience, setExperience] = useState('');
  const [guidanceAreas, setGuidanceAreas] = useState('');
  const [availability, setAvailability] = useState('');
  const [applyState, setApplyState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  useEffect(() => {
    let active = true;
    (async () => {
      const live = await fetchApprovedMentors();
      if (!active) return;
      if (live.length > 0) {
        setMentors(live);
        setUsingStarter(false);
      } else {
        setMentors(STARTER_MENTORS as MentorRecord[]);
        setUsingStarter(true);
      }
      setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, []);

  const visible =
    categoryFilter === 'All'
      ? mentors
      : mentors.filter((m) => m.categories.includes(categoryFilter));

  const openRequest = (mentor: MentorRecord) => {
    if (!user || !user.emailVerified) {
      openAuthModal('signin');
      return;
    }
    setSelectedMentor(mentor);
    setReqTopic('');
    setReqMessage('');
    setReqStatus('idle');
  };

  const handleSendRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !selectedMentor) return;
    setReqStatus('sending');
    try {
      await createMentorshipRequest({
        studentId: user.uid,
        studentName: profile?.fullName || user.displayName || 'ARVORA Student',
        mentorId: selectedMentor.id,
        mentorOwnerId: selectedMentor.ownerId,
        mentorName: selectedMentor.displayName,
        topic: reqTopic,
        message: reqMessage,
      });
      setReqStatus('sent');
    } catch {
      setReqStatus('error');
    }
  };

  const toggleApplyCategory = (slug: string) => {
    setApplyCategories((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : prev.length < 5 ? [...prev, slug] : prev,
    );
  };

  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !user.emailVerified) {
      openAuthModal('signin');
      return;
    }
    setApplyState('sending');
    try {
      await submitMentorApplication(user.uid, {
        displayName,
        roleTitle,
        expertise,
        categories: applyCategories.length > 0 ? applyCategories : ['innovation-and-creative-thinking'],
        experience,
        guidanceAreas,
        availability,
      });
      setApplyState('sent');
    } catch {
      setApplyState('error');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-medium text-[#2563B8]">Mentor Connection</p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#3B2366]">
            Thoughtful guidance, built safely for students.
          </h1>
          <p className="text-base text-[#5E5570] leading-relaxed">
            Only admin-approved mentor profiles appear publicly. Private emails, phone numbers, and contact details are never exposed.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            if (!user || !user.emailVerified) {
              openAuthModal('signin');
              return;
            }
            setApplyOpen(true);
            setApplyState('idle');
          }}
          className="px-6 py-3 rounded-full bg-[#3B2366] text-white text-sm font-semibold hover:bg-[#2563B8] transition-colors shrink-0 w-fit"
        >
          Apply as a mentor
        </button>
      </div>

      {usingStarter && !loading && (
        <p className="text-xs text-[#5E5570] bg-[#F1EBD9] rounded-xl px-4 py-2.5 inline-block">
          Displaying clearly labeled sample mentor profiles. Real mentors appear here once approved in the Admin Dashboard.
        </p>
      )}

      <div className="flex flex-wrap gap-1.5 pb-6 border-b border-[#E0D6BF]">
        <button
          type="button"
          onClick={() => setCategoryFilter('All')}
          className={`px-3.5 py-2 rounded-lg text-xs font-semibold ${
            categoryFilter === 'All' ? 'bg-[#3B2366] text-white' : 'bg-[#F1EBD9] text-[#5E5570]'
          }`}
        >
          All fields
        </button>
        {['software-development', 'artificial-intelligence', 'photography', 'film-making', 'agriculture-and-farming', 'entrepreneurship'].map((slug) => {
          const cat = INTEREST_CATEGORIES.find((c) => c.slug === slug);
          if (!cat) return null;
          return (
            <button
              key={slug}
              type="button"
              onClick={() => setCategoryFilter(slug)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold ${
                categoryFilter === slug ? 'bg-[#3B2366] text-white' : 'bg-[#F1EBD9] text-[#5E5570]'
              }`}
            >
              {cat.name}
            </button>
          );
        })}
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((k) => (
            <div key={k} className="h-60 bg-[#F1EBD9] rounded-2xl animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((mentor) => (
            <article
              key={mentor.id}
              className="bg-white border border-[#E0D6BF] rounded-2xl p-6 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-[#2563B8]">
                    {mentor.isDemo ? 'Sample profile · ' : 'Approved · '}
                    {mentor.availability}
                  </p>
                  <h2 className="text-xl font-bold text-[#3B2366] mt-1">{mentor.displayName}</h2>
                  <p className="text-sm font-medium text-[#5E5570]">{mentor.roleTitle}</p>
                </div>
                <p className="text-sm text-[#261E38] leading-relaxed">{mentor.experience}</p>
                <div className="pt-3 border-t border-[#F1EBD9] space-y-1 text-xs">
                  <p className="text-[#5E5570]">Expertise: <span className="text-[#261E38] font-medium">{mentor.expertise}</span></p>
                  <p className="text-[#5E5570]">Guidance: <span className="text-[#261E38] font-medium">{mentor.guidanceAreas}</span></p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => openRequest(mentor)}
                className="w-full py-2.5 px-4 rounded-xl border border-[#3B2366] text-[#3B2366] text-sm font-semibold hover:bg-[#F1EBD9] transition-colors"
              >
                Request mentorship
              </button>
            </article>
          ))}
        </div>
      )}

      {/* Request Mentorship Modal */}
      {selectedMentor && (
        <div className="fixed inset-0 z-50 bg-[#3B2366]/45 backdrop-blur-sm flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <div className="bg-white border border-[#E0D6BF] rounded-2xl max-w-lg w-full p-6 sm:p-8 relative space-y-5">
            <button
              type="button"
              aria-label="Close mentorship request dialog"
              onClick={() => setSelectedMentor(null)}
              className="absolute top-5 right-5 p-2 rounded-full text-[#5E5570] hover:bg-[#F1EBD9]"
            >
              <X className="w-5 h-5" />
            </button>
            <div>
              <p className="text-xs font-medium text-[#2563B8]">Mentorship request</p>
              <h2 className="text-2xl font-bold text-[#3B2366] mt-1">{selectedMentor.displayName}</h2>
              <p className="text-xs text-[#5E5570] mt-1">Requests are reviewed privately. No contact info is shared automatically.</p>
            </div>
            {reqStatus === 'sent' ? (
              <div className="py-6 text-center space-y-3">
                <div className="w-10 h-10 rounded-full bg-[#F1EBD9] text-[#3B2366] mx-auto flex items-center justify-center">
                  <Check className="w-5 h-5" />
                </div>
                <p className="font-semibold text-[#3B2366]">Request submitted.</p>
                <p className="text-sm text-[#5E5570]">Track status or cancel anytime inside your student dashboard.</p>
                <button
                  type="button"
                  onClick={() => setSelectedMentor(null)}
                  className="px-5 py-2 rounded-full bg-[#3B2366] text-white text-sm font-semibold"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSendRequest} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#261E38] mb-1.5">Topic</label>
                  <input
                    type="text"
                    required
                    minLength={3}
                    value={reqTopic}
                    onChange={(e) => setReqTopic(e.target.value)}
                    placeholder="e.g., First Python project feedback"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#261E38] mb-1.5">What guidance are you hoping for?</label>
                  <textarea
                    rows={4}
                    required
                    minLength={10}
                    value={reqMessage}
                    onChange={(e) => setReqMessage(e.target.value)}
                    placeholder="Share your learning goal (do not include private phone numbers or home addresses)."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm"
                  />
                </div>
                {reqStatus === 'error' && (
                  <p className="text-xs text-[#991B1B]">Could not submit request. Please try again.</p>
                )}
                <button
                  type="submit"
                  disabled={reqStatus === 'sending'}
                  className="w-full py-2.5 rounded-xl bg-[#3B2366] text-white text-sm font-semibold hover:bg-[#2563B8] disabled:opacity-60"
                >
                  {reqStatus === 'sending' ? 'Submitting...' : 'Send request'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Mentor Application Modal */}
      {applyOpen && (
        <div className="fixed inset-0 z-50 bg-[#3B2366]/45 backdrop-blur-sm flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <div className="bg-white border border-[#E0D6BF] rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 relative space-y-5">
            <button
              type="button"
              aria-label="Close mentor application"
              onClick={() => setApplyOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full text-[#5E5570] hover:bg-[#F1EBD9]"
            >
              <X className="w-5 h-5" />
            </button>
            <div>
              <p className="text-xs font-medium text-[#2563B8]">Mentor Application</p>
              <h2 className="text-2xl font-bold text-[#3B2366] mt-1">Share your experience with young learners.</h2>
              <p className="text-xs text-[#5E5570] mt-1">
                All applications enter pending status until reviewed by an ARVORA administrator.
              </p>
            </div>
            {applyState === 'sent' ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-10 h-10 rounded-full bg-[#F1EBD9] text-[#3B2366] mx-auto flex items-center justify-center">
                  <Check className="w-5 h-5" />
                </div>
                <p className="font-semibold text-[#3B2366]">Application received for review.</p>
                <p className="text-sm text-[#5E5570]">Once approved by an admin, your public profile appears in the directory.</p>
                <button
                  type="button"
                  onClick={() => setApplyOpen(false)}
                  className="px-5 py-2 rounded-full bg-[#3B2366] text-white text-sm font-semibold"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplySubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold mb-1">Display name</label>
                    <input required value={displayName} onChange={(e) => setDisplayName(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Role / title</label>
                    <input required value={roleTitle} onChange={(e) => setRoleTitle(e.target.value)} placeholder="e.g., Educator, Designer" className="w-full px-3.5 py-2.5 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Skills & expertise</label>
                  <input required value={expertise} onChange={(e) => setExpertise(e.target.value)} placeholder="Python, film editing, soil science..." className="w-full px-3.5 py-2.5 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-2">Categories (up to 5)</label>
                  <div className="flex flex-wrap gap-1.5">
                    {INTEREST_CATEGORIES.map((c) => (
                      <button
                        key={c.slug}
                        type="button"
                        onClick={() => toggleApplyCategory(c.slug)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${
                          applyCategories.includes(c.slug)
                            ? 'bg-[#3B2366] text-white border-[#3B2366]'
                            : 'bg-[#FAF6EC] text-[#5E5570] border-[#E0D6BF]'
                        }`}
                      >
                        {c.name}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Experience summary</label>
                  <textarea rows={3} required minLength={10} value={experience} onChange={(e) => setExperience(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold mb-1">Areas of guidance</label>
                    <input required minLength={5} value={guidanceAreas} onChange={(e) => setGuidanceAreas(e.target.value)} placeholder="Portfolios, study plans..." className="w-full px-3.5 py-2.5 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Availability</label>
                    <input required value={availability} onChange={(e) => setAvailability(e.target.value)} placeholder="e.g., 2 hrs/month" className="w-full px-3.5 py-2.5 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm" />
                  </div>
                </div>
                {applyState === 'error' && (
                  <p className="text-xs text-[#991B1B]">Could not submit application. Please check all fields.</p>
                )}
                <button
                  type="submit"
                  disabled={applyState === 'sending'}
                  className="w-full py-2.5 rounded-xl bg-[#3B2366] text-white text-sm font-semibold hover:bg-[#2563B8] disabled:opacity-60"
                >
                  {applyState === 'sending' ? 'Submitting...' : 'Submit application for review'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
