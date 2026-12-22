import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { COMMUNITY_IMAGE, getCategoryBySlug, STARTER_EVENTS } from '../data/catalog';
import type { EventRecord } from '../lib/types';
import { fetchPublishedEvents } from '../services/arvoraApi';

export const CommunityPage: React.FC = () => {
  const [events, setEvents] = useState<EventRecord[]>(STARTER_EVENTS as EventRecord[]);
  const [usingStarter, setUsingStarter] = useState(true);

  useEffect(() => {
    let active = true;
    fetchPublishedEvents().then((live) => {
      if (!active) return;
      if (live.length > 0) {
        setEvents(live);
        setUsingStarter(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 space-y-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-medium text-[#2563B8]">ARVORA Community</p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#3B2366]">
            Curiosity grows faster together.
          </h1>
          <p className="text-base leading-relaxed text-[#5E5570]">
            Designed for teenagers and young builders, the ARVORA community emphasizes respectful collaboration, project feedback, safe mentorship, and open learning circles—without noisy feeds or public messaging risks.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/mentors"
              className="px-6 py-3 rounded-full bg-[#3B2366] text-white text-sm font-semibold hover:bg-[#2563B8]"
            >
              Browse mentors
            </Link>
            <Link
              to="/discover"
              className="px-6 py-3 rounded-full border border-[#E0D6BF] bg-white text-[#3B2366] text-sm font-semibold hover:bg-[#F1EBD9]"
            >
              Take discovery guide
            </Link>
          </div>
        </div>
        <div className="lg:col-span-6 rounded-3xl overflow-hidden bg-[#3B2366] aspect-[16/10]">
          <img
            src={COMMUNITY_IMAGE}
            alt="Students and mentor collaborating around project plans outdoors"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-[#E0D6BF] pt-12">
        {[
          {
            num: '01',
            title: 'Peer collaboration',
            body: 'Explore project ideas across 14 fields and share structured reflections with study circles rather than popularity contests.',
          },
          {
            num: '02',
            title: 'Safe mentorship',
            body: 'Mentors are reviewed by administrators before appearing publicly, and private contact details remain hidden.',
          },
          {
            num: '03',
            title: 'Real-world projects',
            body: 'Every learning roadmap culminates in honest beginner projects—notebooks, scripts, prototypes, and photo essays.',
          },
        ].map((pillar) => (
          <div key={pillar.num} className="bg-white border border-[#E0D6BF] rounded-2xl p-6 space-y-2">
            <span className="font-mono text-xs text-[#2563B8] tabular-nums">{pillar.num}</span>
            <h2 className="text-xl font-bold text-[#3B2366]">{pillar.title}</h2>
            <p className="text-sm text-[#5E5570] leading-relaxed">{pillar.body}</p>
          </div>
        ))}
      </section>

      <section className="space-y-6 border-t border-[#E0D6BF] pt-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-[#2563B8]">Events & Learning Circles</p>
            <h2 className="text-3xl font-bold text-[#3B2366] mt-1">Upcoming community sessions</h2>
          </div>
          {usingStarter && (
            <span className="text-xs text-[#5E5570]">Sample placeholder schedule</span>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {events.map((evt) => {
            const cat = getCategoryBySlug(evt.categorySlug);
            return (
              <div key={evt.id} className="bg-white border border-[#E0D6BF] rounded-2xl p-6 space-y-3">
                <p className="text-xs text-[#5E5570]">
                  {evt.format} · {evt.dateLabel}
                  {evt.isDemo ? ' · Demo' : ''}
                </p>
                <h3 className="text-lg font-bold text-[#3B2366]">{evt.title}</h3>
                <p className="text-sm text-[#5E5570] leading-relaxed">{evt.description}</p>
                {cat && (
                  <Link
                    to={`/interests/${cat.slug}`}
                    className="inline-block text-xs font-semibold text-[#2563B8] pt-2"
                  >
                    Related: {cat.name} →
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-[#F1EBD9] rounded-3xl p-8 sm:p-10 space-y-3">
        <p className="text-xs font-medium text-[#2563B8]">Success stories · Placeholder</p>
        <h2 className="text-2xl font-bold text-[#3B2366]">Real learner stories will be published here.</h2>
        <p className="text-sm text-[#5E5570] max-w-2xl leading-relaxed">
          ARVORA never publishes fictional testimonials or fabricated achievements. As verified cohorts complete projects with consent, authentic student stories and reflections will appear in this section.
        </p>
      </section>
    </div>
  );
};
