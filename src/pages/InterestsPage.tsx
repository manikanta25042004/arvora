import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Search } from 'lucide-react';
import { CategoryArt } from '../components/CategoryArt';
import { INTEREST_CATEGORIES } from '../data/catalog';
import type { CategoryCluster } from '../lib/types';

export const InterestsPage: React.FC = () => {
  const [cluster, setCluster] = useState<'All' | CategoryCluster>('All');
  const [search, setSearch] = useState('');

  const filtered = INTEREST_CATEGORIES.filter((cat) => {
    const matchesCluster = cluster === 'All' || cat.cluster === cluster;
    const q = search.trim().toLowerCase();
    const matchesQuery =
      !q ||
      cat.name.toLowerCase().includes(q) ||
      cat.shortDescription.toLowerCase().includes(q) ||
      cat.skills.some((s) => s.toLowerCase().includes(q));
    return matchesCluster && matchesQuery;
  });

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 space-y-12">
      <div className="max-w-2xl space-y-3">
        <p className="text-xs font-medium text-[#2563B8]">Explore Interests</p>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#3B2366]">
          Every Passion Has a Possibility.
        </h1>
        <p className="text-base text-[#5E5570] leading-relaxed">
          Explore all fourteen disciplines. Each category includes starter skills, project suggestions, learning resources, and possible career pathways.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#E0D6BF]">
        <div className="flex flex-wrap gap-1.5 p-1 bg-[#F1EBD9] rounded-xl w-fit">
          {(['All', 'Technology & Science', 'Creative & Media', 'Leadership & Field'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setCluster(tab)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                cluster === tab ? 'bg-white text-[#3B2366]' : 'text-[#5E5570] hover:text-[#3B2366]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-[#5E5570] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by interest or skill..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E0D6BF] bg-white text-sm"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white border border-[#E0D6BF] rounded-2xl p-12 text-center space-y-3">
          <p className="text-base font-semibold text-[#3B2366]">No categories matched your filter.</p>
          <button
            type="button"
            onClick={() => {
              setCluster('All');
              setSearch('');
            }}
            className="px-4 py-2 rounded-full border border-[#E0D6BF] text-sm font-semibold text-[#3B2366]"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((cat) => (
            <Link
              key={cat.slug}
              to={`/interests/${cat.slug}`}
              className="group bg-white border border-[#E0D6BF] rounded-2xl overflow-hidden flex flex-col hover:border-[#2563B8] transition-colors"
            >
              <CategoryArt
                title={cat.name}
                image={cat.image}
                imagePosition={cat.imagePosition}
                tone={cat.artTone}
                motif={cat.artMotif}
                index={cat.index}
              />
              <div className="p-6 flex-1 flex flex-col">
                <p className="text-xs text-[#5E5570] tabular-nums">
                  {cat.index} · {cat.cluster}
                </p>
                <h2 className="text-xl font-bold text-[#3B2366] mt-1 group-hover:text-[#2563B8] transition-colors">
                  {cat.name}
                </h2>
                <p className="text-sm text-[#5E5570] leading-relaxed mt-2 flex-1">
                  {cat.shortDescription}
                </p>
                <p className="text-xs text-[#5E5570] mt-4 pt-3 border-t border-[#F1EBD9] flex items-center justify-between">
                  <span>{cat.skills.slice(0, 2).join(' · ')}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#2563B8] shrink-0" />
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};
