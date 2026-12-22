import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Bookmark, Check } from 'lucide-react';
import { CategoryArt } from '../components/CategoryArt';
import { useAuth } from '../context/AuthContext';
import { getCategoryBySlug, getPathBySlug } from '../data/catalog';
import { isSafeExternalUrl } from '../lib/firebase';
import type { CategoryResource } from '../lib/types';
import { createOrUpdateProfile, fetchSavedResources, saveResourceItem } from '../services/arvoraApi';

export const CategoryDetailPage: React.FC = () => {
  const { slug = '' } = useParams();
  const category = getCategoryBySlug(slug);
  const { user, profile, openAuthModal, refreshProfile } = useAuth();
  const [savedKeys, setSavedKeys] = useState<string[]>([]);
  const [savingKey, setSavingKey] = useState<string | null>(null);
  const [interestBusy, setInterestBusy] = useState(false);

  const isSelectedInterest = Boolean(profile?.interests.includes(slug));

  useEffect(() => {
    if (!user || !user.emailVerified) {
      setSavedKeys([]);
      return;
    }
    let active = true;
    fetchSavedResources(user.uid)
      .then((items) => {
        if (active) setSavedKeys(items.map((i) => i.resourceKey));
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [user]);

  if (!category) {
    return (
      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-24 text-center space-y-4">
        <h1 className="text-3xl font-bold text-[#3B2366]">Category not found.</h1>
        <p className="text-sm text-[#5E5570]">Explore all fourteen ARVORA interest categories to find your direction.</p>
        <Link
          to="/interests"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#3B2366] text-white text-sm font-semibold"
        >
          Back to categories
        </Link>
      </div>
    );
  }

  const relatedPath = category.relatedPathSlug ? getPathBySlug(category.relatedPathSlug) : undefined;

  const handleToggleInterest = async () => {
    if (!user || !user.emailVerified || !profile) {
      openAuthModal('signin');
      return;
    }
    setInterestBusy(true);
    try {
      const next = isSelectedInterest
        ? profile.interests.filter((i) => i !== slug)
        : Array.from(new Set([...profile.interests, slug])).slice(0, 14);
      await createOrUpdateProfile(
        user.uid,
        {
          fullName: profile.fullName,
          email: profile.email,
          ageRange: profile.ageRange,
          educationLevel: profile.educationLevel,
          location: profile.location,
          bio: profile.bio,
          interests: next,
        },
        true,
      );
      await refreshProfile();
    } finally {
      setInterestBusy(false);
    }
  };

  const handleSaveResource = async (res: CategoryResource) => {
    if (!user || !user.emailVerified) {
      openAuthModal('signin');
      return;
    }
    setSavingKey(res.key);
    try {
      await saveResourceItem(user.uid, {
        resourceKey: res.key,
        title: res.title,
        categorySlug: category.slug,
        url: isSafeExternalUrl(res.url) ? res.url : '',
        resourceType: res.type,
      });
      setSavedKeys((prev) => Array.from(new Set([...prev, res.key])));
    } finally {
      setSavingKey(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 space-y-16">
      <Link
        to="/interests"
        className="inline-flex items-center gap-2 text-sm font-medium text-[#5E5570] hover:text-[#3B2366]"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>All 14 categories</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-medium text-[#2563B8] tabular-nums">
            {category.index} · {category.cluster}
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#3B2366]">
            {category.name}
          </h1>
          <p className="text-base leading-relaxed text-[#5E5570]">{category.overview}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              disabled={interestBusy}
              onClick={handleToggleInterest}
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-colors ${
                isSelectedInterest
                  ? 'bg-[#6CE09C] text-[#3B2366]'
                  : 'bg-[#3B2366] text-white hover:bg-[#2563B8]'
              }`}
            >
              {isSelectedInterest ? <Check className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
              <span>{isSelectedInterest ? 'Saved to my interests' : 'Save this interest'}</span>
            </button>
            {relatedPath && (
              <Link
                to={`/paths/${relatedPath.slug}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#E0D6BF] bg-white text-sm font-semibold text-[#3B2366] hover:bg-[#F1EBD9]"
              >
                <span>Open {relatedPath.title} path</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>
        <div className="lg:col-span-6">
          <CategoryArt
            title={category.name}
            image={category.image}
            imagePosition={category.imagePosition}
            tone={category.artTone}
            motif={category.artMotif}
            index={category.index}
            aspectClass="aspect-[4/3]"
            className="rounded-3xl"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-10 border-t border-[#E0D6BF]">
        <div className="lg:col-span-4 space-y-4">
          <h2 className="text-xl font-bold text-[#3B2366]">Related skills</h2>
          <ul className="divide-y divide-[#E0D6BF] border-y border-[#E0D6BF]">
            {category.skills.map((skill) => (
              <li key={skill} className="py-3 text-sm text-[#261E38]">
                {skill}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-4 space-y-4">
          <h2 className="text-xl font-bold text-[#3B2366]">Starter project ideas</h2>
          <ul className="space-y-3">
            {category.projects.map((proj, idx) => (
              <li key={proj} className="bg-white border border-[#E0D6BF] rounded-2xl p-4 text-sm text-[#261E38] leading-relaxed">
                <span className="font-mono text-xs text-[#2563B8] block mb-1 tabular-nums">0{idx + 1}</span>
                {proj}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-4 space-y-4">
          <h2 className="text-xl font-bold text-[#3B2366]">Possible careers</h2>
          <ul className="divide-y divide-[#E0D6BF] border-y border-[#E0D6BF]">
            {category.careers.map((career) => (
              <li key={career} className="py-3 text-sm text-[#261E38]">
                {career}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="pt-10 border-t border-[#E0D6BF] space-y-6">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-[#3B2366]">Starter learning resources</h2>
          <p className="text-sm text-[#5E5570]">Bookmark guides to revisit them inside your student dashboard.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {category.resources.map((res) => {
            const saved = savedKeys.includes(res.key);
            return (
              <div key={res.key} className="bg-white border border-[#E0D6BF] rounded-2xl p-6 flex flex-col justify-between">
                <div className="space-y-2">
                  <p className="text-xs text-[#5E5570]">{res.type} · {res.note}</p>
                  <h3 className="text-base font-bold text-[#3B2366]">{res.title}</h3>
                  <p className="text-sm text-[#5E5570] leading-relaxed">{res.description}</p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#F1EBD9] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    disabled={saved || savingKey === res.key}
                    onClick={() => handleSaveResource(res)}
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                      saved ? 'text-[#2563B8]' : 'text-[#3B2366] hover:text-[#2563B8]'
                    }`}
                  >
                    {saved ? <Check className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
                    <span>{saved ? 'Saved' : savingKey === res.key ? 'Saving...' : 'Save resource'}</span>
                  </button>
                  {isSafeExternalUrl(res.url) && (
                    <a
                      href={res.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-[#2563B8] underline"
                    >
                      Open
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
