import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, RotateCcw } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import {
  computeRuleBasedRecommendations,
  DISCOVERY_ACTIVITIES,
  DISCOVERY_SKILLS,
  DISCOVERY_SUBJECTS,
  getCategoryBySlug,
  getPathBySlug,
  WORK_ENV_MAP,
  WORK_STYLE_MAP,
} from '../data/catalog';
import type { WorkEnvironment, WorkStyle } from '../lib/types';
import { createOrUpdateProfile, saveDiscoveryResponse } from '../services/arvoraApi';

export const DiscoverPage: React.FC = () => {
  const { user, profile, openAuthModal, refreshProfile } = useAuth();
  const [step, setStep] = useState(0);
  const [activities, setActivities] = useState<string[]>([]);
  const [subjects, setSubjects] = useState<string[]>([]);
  const [workStyle, setWorkStyle] = useState<WorkStyle>('creating');
  const [desiredSkills, setDesiredSkills] = useState<string[]>([]);
  const [workEnvironment, setWorkEnvironment] = useState<WorkEnvironment>('studio');
  const [result, setResult] = useState<ReturnType<typeof computeRuleBasedRecommendations> | null>(null);
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');

  const toggle = (list: string[], setter: (v: string[]) => void, id: string) => {
    setter(list.includes(id) ? list.filter((i) => i !== id) : [...list, id]);
  };

  const handleComplete = () => {
    const rec = computeRuleBasedRecommendations({
      activities,
      subjects,
      workStyle,
      desiredSkills,
      workEnvironment,
    });
    setResult(rec);
    setSaveState('idle');
  };

  const handleSaveToAccount = async () => {
    if (!result) return;
    if (!user || !user.emailVerified) {
      openAuthModal('signin');
      return;
    }
    setSaveState('saving');
    try {
      await saveDiscoveryResponse(user.uid, {
        activities,
        subjects,
        workStyle,
        desiredSkills,
        workEnvironment,
        recommendedCategories: result.recommendedCategories,
        recommendedPaths: result.recommendedPaths,
      });
      if (profile) {
        const merged = Array.from(new Set([...profile.interests, ...result.recommendedCategories])).slice(0, 14);
        await createOrUpdateProfile(
          user.uid,
          {
            fullName: profile.fullName,
            email: profile.email,
            ageRange: profile.ageRange,
            educationLevel: profile.educationLevel,
            location: profile.location,
            bio: profile.bio,
            interests: merged,
          },
          true,
        );
        await refreshProfile();
      }
      setSaveState('saved');
    } catch {
      setSaveState('error');
    }
  };

  const handleRetake = () => {
    setResult(null);
    setStep(0);
    setSaveState('idle');
  };

  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-8 py-14 space-y-10">
      <div className="space-y-3">
        <p className="text-xs font-medium text-[#2563B8]">Interest Discovery Guide</p>
        <h1 className="text-4xl font-bold tracking-tight text-[#3B2366]">
          Find starting directions worth exploring.
        </h1>
        <p className="text-sm leading-relaxed text-[#5E5570] max-w-2xl">
          This transparent rule-based guide matches your answers directly against our fourteen interest categories. It is not a scientifically validated psychological or aptitude test.
        </p>
      </div>

      {!result ? (
        <div className="bg-white border border-[#E0D6BF] rounded-3xl p-6 sm:p-10 space-y-8">
          <div className="flex items-center justify-between text-xs text-[#5E5570] tabular-nums">
            <span>Question {step + 1} of 5</span>
            <span>{Math.round(((step + 1) / 5) * 100)}%</span>
          </div>
          <div className="w-full h-1.5 bg-[#F1EBD9] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#2563B8] transition-all duration-300"
              style={{ width: `${((step + 1) / 5) * 100}%` }}
            />
          </div>

          {step === 0 && (
            <div className="space-y-5">
              <h2 className="text-2xl font-bold text-[#3B2366]">What activities do you naturally enjoy?</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {DISCOVERY_ACTIVITIES.map((item) => {
                  const selected = activities.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggle(activities, setActivities, item.id)}
                      className={`text-left p-4 rounded-2xl border text-sm font-medium transition-colors ${
                        selected
                          ? 'bg-[#3B2366] text-white border-[#3B2366]'
                          : 'bg-[#FAF6EC] text-[#261E38] border-[#E0D6BF] hover:bg-[#F1EBD9]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-5">
              <h2 className="text-2xl font-bold text-[#3B2366]">Which subjects interest you most?</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {DISCOVERY_SUBJECTS.map((item) => {
                  const selected = subjects.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggle(subjects, setSubjects, item.id)}
                      className={`text-left p-4 rounded-2xl border text-sm font-medium transition-colors ${
                        selected
                          ? 'bg-[#3B2366] text-white border-[#3B2366]'
                          : 'bg-[#FAF6EC] text-[#261E38] border-[#E0D6BF] hover:bg-[#F1EBD9]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <h2 className="text-2xl font-bold text-[#3B2366]">Which style of work energizes you most?</h2>
              <div className="grid grid-cols-1 gap-3">
                {(Object.keys(WORK_STYLE_MAP) as WorkStyle[]).map((key) => {
                  const active = workStyle === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setWorkStyle(key)}
                      className={`text-left p-4 rounded-2xl border transition-colors ${
                        active
                          ? 'bg-[#3B2366] text-white border-[#3B2366]'
                          : 'bg-[#FAF6EC] text-[#261E38] border-[#E0D6BF] hover:bg-[#F1EBD9]'
                      }`}
                    >
                      <p className="text-sm font-semibold">{WORK_STYLE_MAP[key].label}</p>
                      <p className={`text-xs mt-1 ${active ? 'text-[#D5CAEC]' : 'text-[#5E5570]'}`}>
                        {WORK_STYLE_MAP[key].description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <h2 className="text-2xl font-bold text-[#3B2366]">What skills would you like to develop next?</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {DISCOVERY_SKILLS.map((item) => {
                  const selected = desiredSkills.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggle(desiredSkills, setDesiredSkills, item.id)}
                      className={`text-left p-4 rounded-2xl border text-sm font-medium transition-colors ${
                        selected
                          ? 'bg-[#3B2366] text-white border-[#3B2366]'
                          : 'bg-[#FAF6EC] text-[#261E38] border-[#E0D6BF] hover:bg-[#F1EBD9]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-5">
              <h2 className="text-2xl font-bold text-[#3B2366]">What type of workspace excites you?</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(Object.keys(WORK_ENV_MAP) as WorkEnvironment[]).map((key) => {
                  const active = workEnvironment === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setWorkEnvironment(key)}
                      className={`text-left p-4 rounded-2xl border text-sm font-medium transition-colors ${
                        active
                          ? 'bg-[#3B2366] text-white border-[#3B2366]'
                          : 'bg-[#FAF6EC] text-[#261E38] border-[#E0D6BF] hover:bg-[#F1EBD9]'
                      }`}
                    >
                      {WORK_ENV_MAP[key].label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="flex items-center justify-between pt-4 border-t border-[#F1EBD9]">
            <button
              type="button"
              disabled={step === 0}
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              className="px-5 py-2.5 rounded-full border border-[#E0D6BF] text-sm font-semibold text-[#3B2366] disabled:opacity-40"
            >
              Previous
            </button>
            {step < 4 ? (
              <button
                type="button"
                onClick={() => setStep((s) => Math.min(4, s + 1))}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#3B2366] text-white text-sm font-semibold hover:bg-[#2563B8]"
              >
                <span>Next</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleComplete}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#3B2366] text-white text-sm font-semibold hover:bg-[#2563B8]"
              >
                <span>See suggestions</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-10">
          <div className="bg-[#3B2366] text-[#FAF6EC] rounded-3xl p-8 space-y-5">
            <p className="text-xs font-medium text-[#6CE09C]">Rule-based suggestions ready</p>
            <h2 className="text-3xl font-bold tracking-tight">Your suggested starting directions.</h2>
            <p className="text-sm text-[#D5CAEC] max-w-2xl">
              These matches are calculated transparently from the activities, subjects, skills, work style, and environment you picked above. Save them to your dashboard or retake anytime.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                disabled={saveState === 'saving' || saveState === 'saved'}
                onClick={handleSaveToAccount}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#6CE09C] text-[#3B2366] text-sm font-semibold hover:bg-[#8CEBB3] disabled:opacity-75"
              >
                {saveState === 'saved' && <Check className="w-4 h-4" />}
                <span>
                  {saveState === 'saved'
                    ? 'Saved to your account'
                    : saveState === 'saving'
                      ? 'Saving...'
                      : user
                        ? 'Save interests & results'
                        : 'Sign in to save results'}
                </span>
              </button>
              <button
                type="button"
                onClick={handleRetake}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/25 text-white text-sm font-semibold hover:bg-white/10"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Retake guide</span>
              </button>
            </div>
            {saveState === 'error' && (
              <p className="text-xs text-[#FECACA]">Could not save right now. Verify your account email and try again.</p>
            )}
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold text-[#3B2366]">Suggested interest categories</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {result.recommendedCategories.map((slug) => {
                const cat = getCategoryBySlug(slug);
                if (!cat) return null;
                return (
                  <Link
                    key={slug}
                    to={`/interests/${slug}`}
                    className="bg-white border border-[#E0D6BF] rounded-2xl p-6 hover:border-[#2563B8] transition-colors space-y-2"
                  >
                    <p className="text-xs text-[#5E5570]">{cat.cluster}</p>
                    <h4 className="text-lg font-bold text-[#3B2366]">{cat.name}</h4>
                    <p className="text-sm text-[#5E5570]">{cat.shortDescription}</p>
                    <p className="text-xs font-semibold text-[#2563B8] pt-2">Explore resources & projects →</p>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold text-[#3B2366]">Recommended learning paths</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {result.recommendedPaths.map((slug) => {
                const path = getPathBySlug(slug);
                if (!path) return null;
                return (
                  <Link
                    key={slug}
                    to={`/paths/${slug}`}
                    className="bg-white border border-[#E0D6BF] rounded-2xl p-6 hover:border-[#2563B8] transition-colors space-y-2"
                  >
                    <p className="text-xs text-[#5E5570]">
                      {path.level} · {path.stages.length} stages
                    </p>
                    <h4 className="text-lg font-bold text-[#3B2366]">{path.title}</h4>
                    <p className="text-sm text-[#5E5570]">{path.summary}</p>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
