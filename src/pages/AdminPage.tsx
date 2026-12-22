import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { DEFAULT_PLATFORM_SETTINGS, INTEREST_CATEGORIES } from '../data/catalog';
import type {
  ContactMessageRecord,
  EventFormat,
  EventRecord,
  MentorRecord,
  OpportunityRecord,
  OpportunityType,
  PlatformSettingsRecord,
  ProfileRecord,
  VerificationStatus,
} from '../lib/types';
import {
  createEventAdmin,
  createOpportunityAdmin,
  deleteContactMessageAdmin,
  deleteEventAdmin,
  deleteMentorAdmin,
  deleteOpportunityAdmin,
  fetchAdminCounts,
  fetchAllEventsAdmin,
  fetchAllMentorsAdmin,
  fetchAllOpportunitiesAdmin,
  fetchAllProfilesAdmin,
  fetchContactMessagesAdmin,
  fetchPlatformSettings,
  savePlatformSettings,
  seedStarterCatalogAdmin,
  updateMentorStatusAdmin,
  updateOpportunityAdmin,
} from '../services/arvoraApi';

type AdminTab = 'overview' | 'mentors' | 'opportunities' | 'events' | 'students' | 'content' | 'messages';

export const AdminPage: React.FC = () => {
  const { authReady, user, isAdmin, openAuthModal } = useAuth();
  const [tab, setTab] = useState<AdminTab>('overview');
  const [counts, setCounts] = useState({ students: 0, mentors: 0, pendingMentors: 0, opportunities: 0, events: 0, requests: 0 });
  const [mentors, setMentors] = useState<MentorRecord[]>([]);
  const [opportunities, setOpportunities] = useState<OpportunityRecord[]>([]);
  const [events, setEvents] = useState<EventRecord[]>([]);
  const [profiles, setProfiles] = useState<ProfileRecord[]>([]);
  const [messages, setMessages] = useState<ContactMessageRecord[]>([]);
  const [settings, setSettings] = useState<PlatformSettingsRecord>(DEFAULT_PLATFORM_SETTINGS);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');

  // New Opportunity form
  const [oppTitle, setOppTitle] = useState('');
  const [oppDesc, setOppDesc] = useState('');
  const [oppType, setOppType] = useState<OpportunityType>('Workshop');
  const [oppCat, setOppCat] = useState('software-development');
  const [oppEligibility, setOppEligibility] = useState('');
  const [oppProvider, setOppProvider] = useState('');
  const [oppLink, setOppLink] = useState('');
  const [oppDeadline, setOppDeadline] = useState('');
  const [oppVerify, setOppVerify] = useState<VerificationStatus>('Pending Review');

  // New Event form
  const [evtTitle, setEvtTitle] = useState('');
  const [evtDesc, setEvtDesc] = useState('');
  const [evtDate, setEvtDate] = useState('');
  const [evtFormat, setEvtFormat] = useState<EventFormat>('Online');
  const [evtCat, setEvtCat] = useState('innovation-and-creative-thinking');

  const refreshAll = useCallback(async () => {
    if (!isAdmin) return;
    try {
      const [c, m, o, e, p, msg, s] = await Promise.all([
        fetchAdminCounts(),
        fetchAllMentorsAdmin(),
        fetchAllOpportunitiesAdmin(),
        fetchAllEventsAdmin(),
        fetchAllProfilesAdmin(),
        fetchContactMessagesAdmin(),
        fetchPlatformSettings(),
      ]);
      setCounts(c);
      setMentors(m);
      setOpportunities(o);
      setEvents(e);
      setProfiles(p);
      setMessages(msg);
      setSettings(s);
    } catch (err) {
      console.error('Admin load error:', err);
    }
  }, [isAdmin]);

  useEffect(() => {
    void refreshAll();
  }, [refreshAll]);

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
        <h1 className="text-3xl font-bold text-[#3B2366]">Administrator sign-in required.</h1>
        <p className="text-sm text-[#5E5570]">
          This workspace is restricted to verified ARVORA administrators. Public admin registration is disabled.
        </p>
        <button
          type="button"
          onClick={() => openAuthModal('signin')}
          className="px-6 py-3 rounded-full bg-[#3B2366] text-white text-sm font-semibold"
        >
          Sign in
        </button>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="max-w-xl mx-auto px-5 sm:px-8 py-24 text-center space-y-5">
        <h1 className="text-3xl font-bold text-[#3B2366]">Access restricted.</h1>
        <p className="text-sm text-[#5E5570]">
          Your signed-in account does not hold verified administrator permissions.
        </p>
        <Link
          to="/dashboard"
          className="inline-flex px-6 py-3 rounded-full bg-[#3B2366] text-white text-sm font-semibold"
        >
          Go to student dashboard
        </Link>
      </div>
    );
  }

  const flash = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(''), 4000);
  };

  const handleSeed = async () => {
    setBusy(true);
    try {
      await seedStarterCatalogAdmin();
      await refreshAll();
      flash('Starter demonstration catalog seeded into Firestore.');
    } finally {
      setBusy(false);
    }
  };

  const handleCreateOpp = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      await createOpportunityAdmin({
        title: oppTitle,
        description: oppDesc,
        type: oppType,
        categorySlug: oppCat,
        eligibility: oppEligibility,
        provider: oppProvider,
        applicationLink: oppLink,
        deadline: oppDeadline || 'TBD',
        verificationStatus: oppVerify,
        published: true,
      });
      setOppTitle('');
      setOppDesc('');
      setOppEligibility('');
      setOppProvider('');
      setOppLink('');
      setOppDeadline('');
      await refreshAll();
      flash('Opportunity created.');
    } finally {
      setBusy(false);
    }
  };

  const handleCreateEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      await createEventAdmin({
        title: evtTitle,
        description: evtDesc,
        dateLabel: evtDate || 'TBD',
        format: evtFormat,
        categorySlug: evtCat,
        isDemo: false,
        published: true,
      });
      setEvtTitle('');
      setEvtDesc('');
      setEvtDate('');
      await refreshAll();
      flash('Community event published.');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      await savePlatformSettings({
        heroHeadline: settings.heroHeadline,
        heroSubtext: settings.heroSubtext,
        impactStudentsLabel: settings.impactStudentsLabel,
        impactMentorsLabel: settings.impactMentorsLabel,
        impactPathsLabel: settings.impactPathsLabel,
        impactOpportunitiesLabel: settings.impactOpportunitiesLabel,
        impactDisclaimer: settings.impactDisclaimer,
      });
      flash('Homepage settings updated.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E0D6BF]">
        <div>
          <p className="text-xs font-medium text-[#2563B8]">Admin Portal · Verified Role</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#3B2366] mt-1">ARVORA Management</h1>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            disabled={busy}
            onClick={handleSeed}
            className="px-5 py-2.5 rounded-full bg-[#3B2366] text-white text-xs font-semibold hover:bg-[#2563B8] disabled:opacity-60"
          >
            Seed starter demo catalog
          </button>
          <Link
            to="/dashboard"
            className="px-5 py-2.5 rounded-full border border-[#E0D6BF] bg-white text-xs font-semibold text-[#3B2366]"
          >
            Student view
          </Link>
        </div>
      </div>

      {notice && (
        <div className="bg-[#F1EBD9] border border-[#A8DFC0] rounded-xl px-4 py-3 text-sm font-medium text-[#3B2366] flex items-center gap-2">
          <Check className="w-4 h-4 text-[#2563B8]" />
          <span>{notice}</span>
        </div>
      )}

      <div className="flex flex-wrap gap-1.5 p-1 bg-[#F1EBD9] rounded-xl w-fit">
        {([
          ['overview', 'Overview'],
          ['mentors', `Mentors (${mentors.length})`],
          ['opportunities', `Opportunities (${opportunities.length})`],
          ['events', `Events (${events.length})`],
          ['students', `Students (${profiles.length})`],
          ['content', 'Homepage'],
          ['messages', `Messages (${messages.length})`],
        ] as [AdminTab, string][]).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
              tab === id ? 'bg-white text-[#3B2366]' : 'text-[#5E5570] hover:text-[#3B2366]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            { label: 'Registered Students', value: counts.students },
            { label: 'Approved Mentors', value: counts.mentors },
            { label: 'Pending Mentor Apps', value: counts.pendingMentors },
            { label: 'Opportunities Stored', value: counts.opportunities },
            { label: 'Community Events', value: counts.events },
            { label: 'Mentorship Requests', value: counts.requests },
          ].map((k) => (
            <div key={k.label} className="bg-white border border-[#E0D6BF] rounded-2xl p-6">
              <p className="text-3xl font-bold text-[#3B2366] tabular-nums">{k.value}</p>
              <p className="text-xs text-[#5E5570] mt-1">{k.label}</p>
            </div>
          ))}
        </div>
      )}

      {tab === 'mentors' && (
        <div className="bg-white border border-[#E0D6BF] rounded-3xl p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-bold text-[#3B2366]">Mentor applications & directory</h2>
          {mentors.length === 0 ? (
            <p className="text-sm text-[#5E5570]">No mentor records yet. Seed the starter catalog or await applications.</p>
          ) : (
            <div className="divide-y divide-[#F1EBD9]">
              {mentors.map((m) => (
                <div key={m.id} className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-xs text-[#5E5570]">
                      Status: {m.status} · {m.isDemo ? 'Demo' : 'Applicant'}
                    </p>
                    <p className="text-base font-bold text-[#3B2366]">{m.displayName}</p>
                    <p className="text-xs text-[#5E5570]">{m.roleTitle} — {m.expertise}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {m.status !== 'approved' && (
                      <button
                        type="button"
                        onClick={async () => {
                          await updateMentorStatusAdmin(m.id, 'approved');
                          await refreshAll();
                          flash('Mentor approved.');
                        }}
                        className="px-3.5 py-1.5 rounded-lg bg-[#3B2366] text-white text-xs font-semibold"
                      >
                        Approve
                      </button>
                    )}
                    {m.status !== 'rejected' && (
                      <button
                        type="button"
                        onClick={async () => {
                          await updateMentorStatusAdmin(m.id, 'rejected');
                          await refreshAll();
                          flash('Mentor rejected.');
                        }}
                        className="px-3.5 py-1.5 rounded-lg border border-[#E0D6BF] text-xs font-semibold text-[#5E5570]"
                      >
                        Reject
                      </button>
                    )}
                    <button
                      type="button"
                      aria-label={`Delete ${m.displayName}`}
                      onClick={async () => {
                        await deleteMentorAdmin(m.id);
                        await refreshAll();
                      }}
                      className="p-2 text-[#5E5570] hover:text-[#991B1B]"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'opportunities' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form onSubmit={handleCreateOpp} className="lg:col-span-5 bg-white border border-[#E0D6BF] rounded-3xl p-6 space-y-4 h-fit">
            <h2 className="text-lg font-bold text-[#3B2366]">Add opportunity</h2>
            <input required placeholder="Title" value={oppTitle} onChange={(e) => setOppTitle(e.target.value)} className="w-full px-3.5 py-2 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm" />
            <textarea required minLength={10} rows={3} placeholder="Description" value={oppDesc} onChange={(e) => setOppDesc(e.target.value)} className="w-full px-3.5 py-2 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm" />
            <div className="grid grid-cols-2 gap-3">
              <select value={oppType} onChange={(e) => setOppType(e.target.value as OpportunityType)} className="px-3 py-2 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm">
                {['Scholarship', 'Internship', 'Course', 'Hackathon', 'Workshop', 'Competition', 'Mentorship', 'Event'].map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
              <select value={oppCat} onChange={(e) => setOppCat(e.target.value)} className="px-3 py-2 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm">
                {INTEREST_CATEGORIES.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
              </select>
            </div>
            <input required placeholder="Eligibility" value={oppEligibility} onChange={(e) => setOppEligibility(e.target.value)} className="w-full px-3.5 py-2 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm" />
            <input required placeholder="Provider" value={oppProvider} onChange={(e) => setOppProvider(e.target.value)} className="w-full px-3.5 py-2 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm" />
            <div className="grid grid-cols-2 gap-3">
              <input placeholder="Deadline" value={oppDeadline} onChange={(e) => setOppDeadline(e.target.value)} className="px-3 py-2 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm" />
              <select value={oppVerify} onChange={(e) => setOppVerify(e.target.value as VerificationStatus)} className="px-3 py-2 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm">
                <option value="Verified">Verified</option>
                <option value="Pending Review">Pending Review</option>
                <option value="Demonstration Placeholder">Demonstration Placeholder</option>
              </select>
            </div>
            <input placeholder="Application URL (optional https://)" value={oppLink} onChange={(e) => setOppLink(e.target.value)} className="w-full px-3.5 py-2 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm" />
            <button disabled={busy} type="submit" className="w-full py-2.5 rounded-xl bg-[#3B2366] text-white text-sm font-semibold">
              Publish opportunity
            </button>
          </form>

          <div className="lg:col-span-7 bg-white border border-[#E0D6BF] rounded-3xl p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#3B2366]">Stored opportunities</h2>
            {opportunities.length === 0 ? (
              <p className="text-sm text-[#5E5570]">No stored opportunities yet.</p>
            ) : (
              <div className="divide-y divide-[#F1EBD9]">
                {opportunities.map((o) => (
                  <div key={o.id} className="py-4 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs text-[#5E5570]">{o.type} · {o.verificationStatus} · {o.published ? 'Published' : 'Hidden'}</p>
                      <p className="text-sm font-bold text-[#3B2366] mt-0.5">{o.title}</p>
                      <p className="text-xs text-[#5E5570]">{o.provider}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={async () => {
                          await updateOpportunityAdmin(o.id, { published: !o.published });
                          await refreshAll();
                        }}
                        className="px-3 py-1 rounded-lg border border-[#E0D6BF] text-xs font-medium text-[#3B2366]"
                      >
                        {o.published ? 'Hide' : 'Publish'}
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete ${o.title}`}
                        onClick={async () => {
                          await deleteOpportunityAdmin(o.id);
                          await refreshAll();
                        }}
                        className="p-2 text-[#5E5570] hover:text-[#991B1B]"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {tab === 'events' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form onSubmit={handleCreateEvent} className="lg:col-span-5 bg-white border border-[#E0D6BF] rounded-3xl p-6 space-y-4 h-fit">
            <h2 className="text-lg font-bold text-[#3B2366]">Create community event</h2>
            <input required placeholder="Event title" value={evtTitle} onChange={(e) => setEvtTitle(e.target.value)} className="w-full px-3.5 py-2 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm" />
            <textarea required minLength={10} rows={3} placeholder="Description" value={evtDesc} onChange={(e) => setEvtDesc(e.target.value)} className="w-full px-3.5 py-2 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm" />
            <div className="grid grid-cols-2 gap-3">
              <input placeholder="Date / schedule label" value={evtDate} onChange={(e) => setEvtDate(e.target.value)} className="px-3 py-2 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm" />
              <select value={evtFormat} onChange={(e) => setEvtFormat(e.target.value as EventFormat)} className="px-3 py-2 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm">
                <option value="Online">Online</option>
                <option value="In Person">In Person</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>
            <select value={evtCat} onChange={(e) => setEvtCat(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm">
              {INTEREST_CATEGORIES.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
            </select>
            <button disabled={busy} type="submit" className="w-full py-2.5 rounded-xl bg-[#3B2366] text-white text-sm font-semibold">
              Publish event
            </button>
          </form>

          <div className="lg:col-span-7 bg-white border border-[#E0D6BF] rounded-3xl p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#3B2366]">Events list</h2>
            {events.length === 0 ? (
              <p className="text-sm text-[#5E5570]">No events created yet.</p>
            ) : (
              <div className="divide-y divide-[#F1EBD9]">
                {events.map((evt) => (
                  <div key={evt.id} className="py-4 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs text-[#5E5570]">{evt.format} · {evt.dateLabel}</p>
                      <p className="text-sm font-bold text-[#3B2366]">{evt.title}</p>
                    </div>
                    <button
                      type="button"
                      aria-label={`Delete ${evt.title}`}
                      onClick={async () => {
                        await deleteEventAdmin(evt.id);
                        await refreshAll();
                      }}
                      className="p-2 text-[#5E5570] hover:text-[#991B1B]"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {tab === 'students' && (
        <div className="bg-white border border-[#E0D6BF] rounded-3xl p-6 sm:p-8 space-y-4 overflow-x-auto">
          <h2 className="text-xl font-bold text-[#3B2366]">Registered student accounts</h2>
          <table className="w-full text-left text-sm border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-[#E0D6BF] text-xs text-[#5E5570]">
                <th className="py-3 pr-4">Name</th>
                <th className="py-3 pr-4">Email</th>
                <th className="py-3 pr-4">Age Range</th>
                <th className="py-3 pr-4">Education</th>
                <th className="py-3">Interests</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1EBD9]">
              {profiles.map((p) => (
                <tr key={p.ownerId}>
                  <td className="py-3 pr-4 font-semibold text-[#3B2366]">{p.fullName}</td>
                  <td className="py-3 pr-4 text-[#5E5570]">{p.email}</td>
                  <td className="py-3 pr-4 tabular-nums">{p.ageRange}</td>
                  <td className="py-3 pr-4">{p.educationLevel}</td>
                  <td className="py-3 tabular-nums">{p.interests.length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'content' && (
        <form onSubmit={handleSaveSettings} className="max-w-2xl bg-white border border-[#E0D6BF] rounded-3xl p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-bold text-[#3B2366]">Homepage content & impact placeholders</h2>
          <div>
            <label className="block text-xs font-semibold mb-1">Hero headline</label>
            <input value={settings.heroHeadline} onChange={(e) => setSettings({ ...settings, heroHeadline: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Hero subtext</label>
            <textarea rows={2} value={settings.heroSubtext} onChange={(e) => setSettings({ ...settings, heroSubtext: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Learners label</label>
              <input value={settings.impactStudentsLabel} onChange={(e) => setSettings({ ...settings, impactStudentsLabel: e.target.value })} className="w-full px-3.5 py-2 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Mentors label</label>
              <input value={settings.impactMentorsLabel} onChange={(e) => setSettings({ ...settings, impactMentorsLabel: e.target.value })} className="w-full px-3.5 py-2 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Paths label</label>
              <input value={settings.impactPathsLabel} onChange={(e) => setSettings({ ...settings, impactPathsLabel: e.target.value })} className="w-full px-3.5 py-2 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Opportunities label</label>
              <input value={settings.impactOpportunitiesLabel} onChange={(e) => setSettings({ ...settings, impactOpportunitiesLabel: e.target.value })} className="w-full px-3.5 py-2 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Impact disclaimer</label>
            <textarea rows={2} value={settings.impactDisclaimer} onChange={(e) => setSettings({ ...settings, impactDisclaimer: e.target.value })} className="w-full px-3.5 py-2 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm" />
          </div>
          <button disabled={busy} type="submit" className="px-6 py-2.5 rounded-full bg-[#3B2366] text-white text-sm font-semibold">
            Save homepage settings
          </button>
        </form>
      )}

      {tab === 'messages' && (
        <div className="bg-white border border-[#E0D6BF] rounded-3xl p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-bold text-[#3B2366]">Contact inquiries</h2>
          {messages.length === 0 ? (
            <p className="text-sm text-[#5E5570]">No inquiries received yet.</p>
          ) : (
            <div className="divide-y divide-[#F1EBD9]">
              {messages.map((msg) => (
                <div key={msg.id} className="py-4 flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-xs text-[#5E5570]">{msg.senderName} · {msg.senderEmail}</p>
                    <p className="text-sm font-bold text-[#3B2366]">{msg.subject}</p>
                    <p className="text-sm text-[#261E38]">{msg.message}</p>
                  </div>
                  <button
                    type="button"
                    aria-label="Delete message"
                    onClick={async () => {
                      await deleteContactMessageAdmin(msg.id);
                      setMessages((prev) => prev.filter((x) => x.id !== msg.id));
                    }}
                    className="p-2 text-[#5E5570] hover:text-[#991B1B]"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
