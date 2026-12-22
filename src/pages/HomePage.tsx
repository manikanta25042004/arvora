import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { CategoryArt } from '../components/CategoryArt';
import { useAuth } from '../context/AuthContext';
import {
  COMMUNITY_IMAGE,
  DEFAULT_PLATFORM_SETTINGS,
  HERO_IMAGE,
  INTEREST_CATEGORIES,
  LEARNING_PATHS,
  STARTER_EVENTS,
  STARTER_OPPORTUNITIES,
} from '../data/catalog';
import type {
  CategoryCluster,
  EventRecord,
  OpportunityRecord,
  PlatformSettingsRecord,
} from '../lib/types';
import {
  fetchPlatformSettings,
  fetchPublishedEvents,
  fetchPublishedOpportunities,
  submitContactMessage,
} from '../services/arvoraApi';

const STEPS = [
  {
    num: '01',
    title: 'Discover',
    summary: 'Reflect on what naturally holds your attention—creating, building, researching, performing, or solving problems.',
    detail: 'Complete our transparent five-step interest guide. Results suggest fields to explore first rather than assigning fixed labels.',
    actionLabel: 'Start discovery',
    actionTo: '/discover',
  },
  {
    num: '02',
    title: 'Explore',
    summary: 'Browse fourteen distinct fields across technology, science, visual arts, agriculture, leadership, and storytelling.',
    detail: 'Every category opens a structured guide with beginner skills, hands-on starter projects, resource notes, and career directions.',
    actionLabel: 'Browse 14 fields',
    actionTo: '/interests',
  },
  {
    num: '03',
    title: 'Learn',
    summary: 'Follow stage-by-stage roadmaps from fundamentals through portfolio projects at your own steady pace.',
    detail: 'Check off lessons as you finish them, bookmark helpful guides, and save your progress securely in your student dashboard.',
    actionLabel: 'View learning paths',
    actionTo: '/paths',
  },
  {
    num: '04',
    title: 'Grow',
    summary: 'Request guidance from reviewed mentors and stay alert to verified workshops, scholarships, and youth events.',
    detail: 'Mentorship keeps private contact details protected until approved, and every listing displays a clear verification status.',
    actionLabel: 'Meet mentors',
    actionTo: '/mentors',
  },
];

export const HomePage: React.FC = () => {
  const { user, openAuthModal } = useAuth();
  const [settings, setSettings] = useState<PlatformSettingsRecord>(DEFAULT_PLATFORM_SETTINGS);
  const [clusterFilter, setClusterFilter] = useState<'All' | CategoryCluster>('All');
  const [activeStep, setActiveStep] = useState(0);
  const [opportunities, setOpportunities] = useState<OpportunityRecord[]>(
    STARTER_OPPORTUNITIES.slice(0, 4) as OpportunityRecord[],
  );
  const [events, setEvents] = useState<EventRecord[]>(STARTER_EVENTS as EventRecord[]);

  // Contact form
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [contactState, setContactState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [contactError, setContactError] = useState('');

  useEffect(() => {
    let active = true;
    (async () => {
      const [s, o, e] = await Promise.all([
        fetchPlatformSettings(),
        fetchPublishedOpportunities(),
        fetchPublishedEvents(),
      ]);
      if (!active) return;
      setSettings(s);
      if (o.length > 0) setOpportunities(o.slice(0, 4));
      if (e.length > 0) setEvents(e.slice(0, 3));
    })();
    return () => {
      active = false;
    };
  }, []);

  const visibleCategories =
    clusterFilter === 'All'
      ? INTEREST_CATEGORIES
      : INTEREST_CATEGORIES.filter((c) => c.cluster === clusterFilter);

  const handleContact = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !user.emailVerified) {
      openAuthModal('signin');
      return;
    }
    setContactState('sending');
    setContactError('');
    try {
      await submitContactMessage(user.uid, {
        senderName: senderName || user.displayName || 'ARVORA Visitor',
        senderEmail: senderEmail || user.email || '',
        subject: subject || 'General Inquiry',
        message,
      });
      setContactState('sent');
      setSubject('');
      setMessage('');
    } catch {
      setContactState('error');
      setContactError('Unable to send message right now. Please try again shortly.');
    }
  };

  return (
    <div className="bg-[#FAF6EC]">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-20 lg:pt-14 lg:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2 text-sm font-medium">
              <p className="text-[#1A6B4D]">For minds yet to awaken.</p>
              <p className="font-telugu text-base text-[#2563B8]">ప్రతి కలకు ఒక దారి.</p>
            </div>
            <h1 className="text-[clamp(2.5rem,4.4vw,3.9rem)] font-extrabold leading-[1.06] tracking-tight text-[#3B2366]">
              {settings.heroHeadline}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#5E5570] max-w-xl">
              {settings.heroSubtext}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/discover"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#3B2366] text-[#FAF6EC] text-sm font-semibold hover:bg-[#2563B8] transition-colors whitespace-nowrap"
              >
                <span>Discover Your Path</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/opportunities"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#2563B8]/30 bg-[#E8F0FC] text-[#1E4680] text-sm font-semibold hover:bg-[#d8e6fa] transition-colors whitespace-nowrap"
              >
                <span>Explore Opportunities</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden bg-[#3B2366] aspect-[16/11] lg:aspect-[5/4]">
              <img
                src={HERO_IMAGE}
                alt="Young children aged 10 to 15 painting, building robotics, taking photos, caring for plants, and coding in a sunlit studio"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 14 Interest Categories */}
      <section id="interests" className="max-w-7xl mx-auto px-5 sm:px-8 py-20 border-t border-[#E0D6BF]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium text-[#2563B8]">Explore Interests · 14 Fields</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#3B2366]">
              Every Passion Has a Possibility.
            </h2>
          </div>
          <div className="flex flex-wrap gap-1.5 p-1 bg-[#F1EBD9] rounded-xl w-fit">
            {(['All', 'Technology & Science', 'Creative & Media', 'Leadership & Field'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setClusterFilter(tab)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  clusterFilter === tab ? 'bg-white text-[#3B2366]' : 'text-[#5E5570] hover:text-[#3B2366]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {visibleCategories.map((cat) => (
            <Link
              key={cat.slug}
              to={`/interests/${cat.slug}`}
              className="group bg-white border border-[#E0D6BF] rounded-2xl overflow-hidden flex flex-col transition-transform duration-200 editorial-ease hover:-translate-y-0.5"
            >
              <CategoryArt
                title={cat.name}
                image={cat.image}
                imagePosition={cat.imagePosition}
                tone={cat.artTone}
                motif={cat.artMotif}
                index={cat.index}
                aspectClass="aspect-[4/3]"
              />
              <div className="p-5 flex-1 flex flex-col">
                <p className="text-xs text-[#5E5570]">{cat.cluster}</p>
                <h3 className="text-lg font-bold text-[#3B2366] mt-1 group-hover:text-[#2563B8] transition-colors">
                  {cat.name}
                </h3>
                <p className="text-sm text-[#5E5570] leading-relaxed mt-2 flex-1">
                  {cat.shortDescription}
                </p>
                <div className="mt-4 pt-3 border-t border-[#F1EBD9] flex items-center justify-between text-xs font-semibold text-[#3B2366]">
                  <span>Explore</span>
                  <ArrowUpRight className="w-4 h-4 text-[#2563B8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* How ARVORA Works — Interactive Timeline */}
      <section className="bg-[#3B2366] text-[#FAF6EC] py-24 my-8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl space-y-3 mb-14">
            <p className="text-xs font-medium text-[#6CE09C]">How ARVORA Works</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Four clear steps from curiosity to direction.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-3">
              {STEPS.map((step, idx) => {
                const active = activeStep === idx;
                return (
                  <button
                    key={step.num}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`text-left px-5 py-4 rounded-2xl border transition-colors flex items-baseline gap-4 ${
                      active
                        ? 'bg-white/10 border-[#6CE09C]/70 text-white'
                        : 'bg-transparent border-white/15 text-[#D5CAEC] hover:border-white/35'
                    }`}
                  >
                    <span className="font-mono text-sm tabular-nums text-[#6CE09C]">{step.num}</span>
                    <span className="text-base sm:text-lg font-semibold">{step.title}</span>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 bg-[#29164B] border border-white/10 rounded-3xl p-8 sm:p-10 space-y-6">
              <div className="flex items-center gap-3 text-sm font-mono tabular-nums text-[#6CE09C]">
                <span>Step {STEPS[activeStep].num} of 04</span>
              </div>
              <h3 className="text-3xl font-bold tracking-tight text-white">
                {STEPS[activeStep].title}
              </h3>
              <p className="text-lg leading-relaxed text-[#EDE7F8]">
                {STEPS[activeStep].summary}
              </p>
              <p className="text-sm leading-relaxed text-[#B5A6D4] max-w-xl">
                {STEPS[activeStep].detail}
              </p>
              <div className="pt-2">
                <Link
                  to={STEPS[activeStep].actionTo}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#6CE09C] text-[#3B2366] text-sm font-semibold hover:bg-[#8CEBB3] transition-colors"
                >
                  <span>{STEPS[activeStep].actionLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Paths — Crisp Blue Band (20% Blue balance) */}
      <section className="bg-[#E8F0FC] border-y border-[#C7DAFA] py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium text-[#1E4680]">Learning Paths</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#3B2366]">
              Structured roadmaps for self-paced growth.
            </h2>
          </div>
          <Link
            to="/paths"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E4680] hover:text-[#3B2366] whitespace-nowrap"
          >
            <span>All learning paths</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {LEARNING_PATHS.map((path) => (
            <Link
              key={path.slug}
              to={`/paths/${path.slug}`}
              className="group bg-[#FAF6EC] border border-[#C7DAFA] rounded-2xl p-6 flex flex-col justify-between hover:border-[#2563B8] transition-colors"
            >
              <div className="space-y-3">
                <p className="text-xs text-[#1E4680] tabular-nums">
                  {path.level} · {path.stages.length} stages
                </p>
                <h3 className="text-xl font-bold text-[#3B2366] group-hover:text-[#2563B8] transition-colors">
                  {path.title}
                </h3>
                <p className="text-sm text-[#5E5570] leading-relaxed">{path.summary}</p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#E0D6BF] flex items-center justify-between text-xs font-semibold text-[#1E4680]">
                <span>Open roadmap</span>
                <ArrowUpRight className="w-4 h-4 text-[#1A6B4D]" />
              </div>
            </Link>
          ))}
        </div>
        </div>
      </section>

      {/* Opportunities Preview */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20 border-t border-[#E0D6BF]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium text-[#2563B8]">Opportunities · Clearly Labeled</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#3B2366]">
              Scholarships, workshops, courses & hackathons.
            </h2>
            <p className="text-sm text-[#5E5570]">
              Demonstration entries are clearly labeled so you never mistake sample listings for active external programs.
            </p>
          </div>
          <Link
            to="/opportunities"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3B2366] hover:text-[#2563B8] whitespace-nowrap"
          >
            <span>Browse directory</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="divide-y divide-[#E0D6BF] border-y border-[#E0D6BF]">
          {opportunities.map((opp) => (
            <Link
              key={opp.id}
              to="/opportunities"
              className="group py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#F1EBD9]/60 px-3 -mx-3 rounded-xl transition-colors"
            >
              <div className="space-y-1 max-w-2xl">
                <p className="text-xs text-[#5E5570]">
                  {opp.type} · {opp.verificationStatus} · Deadline: {opp.deadline}
                </p>
                <h3 className="text-lg font-bold text-[#3B2366] group-hover:text-[#2563B8] transition-colors">
                  {opp.title}
                </h3>
                <p className="text-sm text-[#5E5570]">{opp.eligibility}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3B2366] whitespace-nowrap shrink-0">
                <span>View details</span>
                <ArrowUpRight className="w-4 h-4 text-[#2563B8]" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Community & Mentorship — Soft Green Band (20% Green balance) */}
      <section className="bg-[#E6F5EC] border-y border-[#BFE6CE] py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 rounded-3xl overflow-hidden bg-[#1A6B4D] aspect-[16/10] lg:aspect-auto">
            <img
              src={COMMUNITY_IMAGE}
              alt="Mentor and students discussing project notebooks together outdoors under green trees"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6 py-2">
            <p className="text-xs font-medium text-[#1A6B4D]">Community & Mentorship</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#3B2366]">
              Learn beside peers and reviewed mentors.
            </h2>
            <p className="text-base leading-relaxed text-[#46534D]">
              ARVORA brings together student collaboration, project feedback, safe mentor introductions, and community learning events—with strict privacy protections designed for young learners.
            </p>
            <div className="divide-y divide-[#BFE6CE] border-y border-[#BFE6CE]">
              {events.map((evt) => (
                <div key={evt.id} className="py-4">
                  <p className="text-xs text-[#1A6B4D]">
                    {evt.format} · {evt.dateLabel}
                  </p>
                  <p className="text-sm font-semibold text-[#261E38] mt-0.5">{evt.title}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/community"
                className="px-6 py-3 rounded-full bg-[#1A6B4D] text-white text-sm font-semibold hover:bg-[#14553D] transition-colors"
              >
                Explore community
              </Link>
              <Link
                to="/mentors"
                className="px-6 py-3 rounded-full border border-[#1A6B4D]/30 bg-[#FAF6EC] text-[#1A6B4D] text-sm font-semibold hover:bg-white transition-colors"
              >
                Find a mentor
              </Link>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* Impact Placeholders (Transparent & Admin-Editable) */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20 border-t border-[#E0D6BF]">
        <div className="max-w-2xl space-y-2 mb-10">
          <p className="text-xs font-medium text-[#2563B8]">Impact Snapshot · Editable Placeholders</p>
          <h2 className="text-3xl font-bold tracking-tight text-[#3B2366]">
            Transparent reporting from day one.
          </h2>
          <p className="text-sm leading-relaxed text-[#5E5570]">{settings.impactDisclaimer}</p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 border-t border-[#E0D6BF] pt-8">
          {[
            { label: 'Registered Learners', value: settings.impactStudentsLabel },
            { label: 'Active Mentors', value: settings.impactMentorsLabel },
            { label: 'Learning Roadmaps', value: settings.impactPathsLabel },
            { label: 'Verified Opportunities', value: settings.impactOpportunitiesLabel },
          ].map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="text-2xl sm:text-3xl font-bold text-[#3B2366] tabular-nums">{item.value}</p>
              <p className="text-sm text-[#5E5570]">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Band */}
      <section id="contact" className="max-w-7xl mx-auto px-5 sm:px-8 py-20 border-t border-[#E0D6BF]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-medium text-[#2563B8]">Contact ARVORA</p>
            <h2 className="text-3xl font-bold tracking-tight text-[#3B2366]">
              Questions, partnerships, or educator inquiries.
            </h2>
            <p className="text-sm leading-relaxed text-[#5E5570]">
              Every dream deserves a direction. Reach out to collaborate on youth workshops, mentor participation, or curated learning resources.
            </p>
            <div className="pt-2 text-sm text-[#261E38] space-y-1">
              <p className="font-semibold">Placeholder Email</p>
              <p className="text-[#5E5570]">hello@arvora-platform.example</p>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#E0D6BF] rounded-3xl p-6 sm:p-8">
            {contactState === 'sent' ? (
              <div className="py-10 text-center space-y-3">
                <div className="mx-auto w-11 h-11 rounded-full bg-[#F1EBD9] text-[#3B2366] flex items-center justify-center">
                  <Check className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-[#3B2366]">Message received.</h3>
                <p className="text-sm text-[#5E5570]">
                  Your inquiry has been securely saved for ARVORA administrators.
                </p>
                <button
                  type="button"
                  onClick={() => setContactState('idle')}
                  className="mt-2 px-5 py-2 rounded-full border border-[#E0D6BF] text-sm font-semibold text-[#3B2366]"
                >
                  Send another note
                </button>
              </div>
            ) : (
              <form onSubmit={handleContact} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#261E38] mb-1.5">Name</label>
                    <input
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      required
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#261E38] mb-1.5">Email</label>
                    <input
                      type="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      required
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm focus:bg-white"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#261E38] mb-1.5">Subject</label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    required
                    placeholder="Workshop, mentorship, or general question"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#261E38] mb-1.5">Message</label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    minLength={10}
                    placeholder="How can ARVORA help?"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm focus:bg-white"
                  />
                </div>
                {contactError && <p className="text-xs text-[#991B1B]">{contactError}</p>}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={contactState === 'sending'}
                    className="px-6 py-3 rounded-full bg-[#3B2366] text-white text-sm font-semibold hover:bg-[#2563B8] transition-colors disabled:opacity-60"
                  >
                    {!user
                      ? 'Sign in to send message'
                      : contactState === 'sending'
                        ? 'Sending...'
                        : 'Send inquiry'}
                  </button>
                  {!user && (
                    <span className="text-xs text-[#5E5570]">
                      Verified sign-in protects against spam.
                    </span>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
