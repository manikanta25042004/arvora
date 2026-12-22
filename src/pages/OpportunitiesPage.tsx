import React, { useEffect, useState } from 'react';
import { Bookmark, Check, Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getCategoryBySlug, STARTER_OPPORTUNITIES } from '../data/catalog';
import { isSafeExternalUrl } from '../lib/firebase';
import type { OpportunityRecord, OpportunityType } from '../lib/types';
import {
  fetchPublishedOpportunities,
  fetchSavedOpportunities,
  saveOpportunityItem,
} from '../services/arvoraApi';

const TYPES: ('All' | OpportunityType)[] = [
  'All',
  'Scholarship',
  'Internship',
  'Course',
  'Hackathon',
  'Workshop',
  'Competition',
  'Mentorship',
  'Event',
];

export const OpportunitiesPage: React.FC = () => {
  const { user, openAuthModal } = useAuth();
  const [items, setItems] = useState<OpportunityRecord[]>(STARTER_OPPORTUNITIES as OpportunityRecord[]);
  const [usingStarter, setUsingStarter] = useState(true);
  const [loading, setLoading] = useState(true);
  const [typeFilter, setTypeFilter] = useState<'All' | OpportunityType>('All');
  const [search, setSearch] = useState('');
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [savingId, setSavingId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    (async () => {
      const live = await fetchPublishedOpportunities();
      if (!active) return;
      if (live.length > 0) {
        setItems(live);
        setUsingStarter(false);
      } else {
        setItems(STARTER_OPPORTUNITIES as OpportunityRecord[]);
        setUsingStarter(true);
      }
      setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!user || !user.emailVerified) {
      setSavedIds([]);
      return;
    }
    let active = true;
    fetchSavedOpportunities(user.uid)
      .then((list) => {
        if (active) setSavedIds(list.map((i) => i.opportunityId));
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [user]);

  const filtered = items.filter((item) => {
    const matchesType = typeFilter === 'All' || item.type === typeFilter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.provider.toLowerCase().includes(q);
    return matchesType && matchesSearch;
  });

  const handleSave = async (opp: OpportunityRecord) => {
    if (!user || !user.emailVerified) {
      openAuthModal('signin');
      return;
    }
    setSavingId(opp.id);
    try {
      await saveOpportunityItem(user.uid, opp.id, opp.title, opp.type);
      setSavedIds((prev) => Array.from(new Set([...prev, opp.id])));
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 space-y-10">
      <div className="max-w-2xl space-y-3">
        <p className="text-xs font-medium text-[#2563B8]">Opportunities Directory</p>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#3B2366]">
          Scholarships, workshops, courses & more.
        </h1>
        <p className="text-base text-[#5E5570] leading-relaxed">
          Every listing displays its provider and verification label clearly. Demonstration entries do not represent live external awards or partnerships.
        </p>
        {usingStarter && !loading && (
          <p className="text-xs text-[#5E5570] bg-[#F1EBD9] rounded-xl px-4 py-2.5 inline-block">
            Showing starter demonstration entries. Administrators can seed or publish live verified listings in the Admin Dashboard.
          </p>
        )}
      </div>

      <div className="space-y-4 pb-6 border-b border-[#E0D6BF]">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-[#5E5570] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search opportunities..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E0D6BF] bg-white text-sm"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {TYPES.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTypeFilter(t)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                typeFilter === t
                  ? 'bg-[#3B2366] text-white'
                  : 'bg-[#F1EBD9] text-[#5E5570] hover:text-[#3B2366]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map((k) => (
            <div key={k} className="h-44 rounded-2xl bg-[#F1EBD9] animate-pulse" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white border border-[#E0D6BF] rounded-2xl p-12 text-center space-y-3">
          <p className="text-base font-semibold text-[#3B2366]">No opportunities match this filter.</p>
          <button
            type="button"
            onClick={() => {
              setTypeFilter('All');
              setSearch('');
            }}
            className="px-4 py-2 rounded-full border border-[#E0D6BF] text-sm font-semibold text-[#3B2366]"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((opp) => {
            const saved = savedIds.includes(opp.id);
            const cat = getCategoryBySlug(opp.categorySlug);
            const hasLink = isSafeExternalUrl(opp.applicationLink);
            return (
              <article
                key={opp.id}
                className="bg-white border border-[#E0D6BF] rounded-2xl p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-2.5">
                  <p className="text-xs text-[#5E5570]">
                    {opp.type}
                    {cat ? ` · ${cat.name}` : ''}
                    {` · ${opp.verificationStatus}`}
                  </p>
                  <h2 className="text-xl font-bold text-[#3B2366]">{opp.title}</h2>
                  <p className="text-sm text-[#5E5570] leading-relaxed">{opp.description}</p>
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-3 border-t border-[#F1EBD9] text-xs">
                    <div>
                      <dt className="text-[#5E5570]">Provider</dt>
                      <dd className="font-semibold text-[#261E38]">{opp.provider}</dd>
                    </div>
                    <div>
                      <dt className="text-[#5E5570]">Deadline</dt>
                      <dd className="font-semibold text-[#261E38] tabular-nums">{opp.deadline}</dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-[#5E5570]">Eligibility</dt>
                      <dd className="font-medium text-[#261E38]">{opp.eligibility}</dd>
                    </div>
                  </dl>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#F1EBD9]">
                  <button
                    type="button"
                    disabled={saved || savingId === opp.id}
                    onClick={() => handleSave(opp)}
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                      saved ? 'text-[#2563B8]' : 'text-[#3B2366] hover:text-[#2563B8]'
                    }`}
                  >
                    {saved ? <Check className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
                    <span>{saved ? 'Saved' : savingId === opp.id ? 'Saving...' : 'Save opportunity'}</span>
                  </button>
                  {hasLink ? (
                    <a
                      href={opp.applicationLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-full bg-[#3B2366] text-white text-xs font-semibold hover:bg-[#2563B8]"
                    >
                      Open application
                    </a>
                  ) : (
                    <span className="text-xs text-[#5E5570]">No external link yet</span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
