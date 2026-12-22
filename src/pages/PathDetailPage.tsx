import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getCategoryBySlug, getPathBySlug, getTotalLessons } from '../data/catalog';
import { isSafeExternalUrl } from '../lib/firebase';
import type { EnrollmentRecord } from '../lib/types';
import {
  enrollInPath,
  fetchUserEnrollments,
  updateEnrollmentProgress,
} from '../services/arvoraApi';

export const PathDetailPage: React.FC = () => {
  const { slug = '' } = useParams();
  const path = getPathBySlug(slug);
  const { user, openAuthModal } = useAuth();
  const [enrollment, setEnrollment] = useState<EnrollmentRecord | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user || !user.emailVerified || !path) {
      setEnrollment(null);
      return;
    }
    let active = true;
    fetchUserEnrollments(user.uid)
      .then((list) => {
        if (!active) return;
        setEnrollment(list.find((e) => e.pathId === path.slug) || null);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [user, path]);

  if (!path) {
    return (
      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-24 text-center space-y-4">
        <h1 className="text-3xl font-bold text-[#3B2366]">Learning path not found.</h1>
        <Link
          to="/paths"
          className="inline-flex px-5 py-2.5 rounded-full bg-[#3B2366] text-white text-sm font-semibold"
        >
          Back to learning paths
        </Link>
      </div>
    );
  }

  const totalLessons = getTotalLessons(path);
  const completedIds = enrollment?.completedLessonIds || [];
  const percent = enrollment?.progressPercent || 0;
  const category = getCategoryBySlug(path.categorySlug);

  const handleEnroll = async () => {
    if (!user || !user.emailVerified) {
      openAuthModal('signin');
      return;
    }
    setBusy(true);
    setError('');
    try {
      const rec = await enrollInPath(user.uid, path.slug, path.title);
      setEnrollment(rec);
    } catch {
      setError('Could not enroll right now. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const handleToggleLesson = async (lessonId: string) => {
    if (!user || !user.emailVerified) {
      openAuthModal('signin');
      return;
    }
    setBusy(true);
    setError('');
    try {
      let current = enrollment;
      if (!current) {
        current = await enrollInPath(user.uid, path.slug, path.title);
      }
      const next = current.completedLessonIds.includes(lessonId)
        ? current.completedLessonIds.filter((id) => id !== lessonId)
        : [...current.completedLessonIds, lessonId];
      const nextPercent = await updateEnrollmentProgress(current.id, next, totalLessons);
      setEnrollment({
        ...current,
        completedLessonIds: next,
        progressPercent: nextPercent,
      });
    } catch {
      setError('Could not save lesson progress. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 py-12 space-y-12">
      <Link
        to="/paths"
        className="inline-flex items-center gap-2 text-sm font-medium text-[#5E5570] hover:text-[#3B2366]"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>All learning paths</span>
      </Link>

      <div className="bg-white border border-[#E0D6BF] rounded-3xl p-7 sm:p-10 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs text-[#2563B8] font-medium tabular-nums">
              {category ? `${category.name} · ` : ''}
              {path.level} · {path.stages.length} stages · {totalLessons} lessons
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#3B2366]">
              {path.title}
            </h1>
            <p className="text-base text-[#5E5570] leading-relaxed">{path.summary}</p>
          </div>
          {!enrollment ? (
            <button
              type="button"
              disabled={busy}
              onClick={handleEnroll}
              className="px-6 py-3 rounded-full bg-[#3B2366] text-white text-sm font-semibold hover:bg-[#2563B8] transition-colors shrink-0"
            >
              {busy ? 'Enrolling...' : user ? 'Enroll in path' : 'Sign in to track progress'}
            </button>
          ) : (
            <div className="min-w-[200px] space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold text-[#3B2366] tabular-nums">
                <span>Your progress</span>
                <span>{percent}%</span>
              </div>
              <div className="h-2 bg-[#F1EBD9] rounded-full overflow-hidden">
                <div className="h-full bg-[#2563B8] transition-all duration-300" style={{ width: `${percent}%` }} />
              </div>
              <p className="text-xs text-[#5E5570] tabular-nums">
                {completedIds.length} of {totalLessons} lessons checked off
              </p>
            </div>
          )}
        </div>
        {error && <p className="text-xs text-[#991B1B]">{error}</p>}
      </div>

      <div className="space-y-8">
        {path.stages.map((stage) => {
          const doneCount = stage.lessons.filter((l) => completedIds.includes(l.id)).length;
          return (
            <section
              key={stage.number}
              className="bg-white border border-[#E0D6BF] rounded-3xl p-6 sm:p-8 space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-[#F1EBD9]">
                <div>
                  <p className="text-xs font-mono text-[#2563B8] tabular-nums">
                    Stage {String(stage.number).padStart(2, '0')} · {stage.level}
                  </p>
                  <h2 className="text-2xl font-bold text-[#3B2366] mt-1">{stage.title}</h2>
                </div>
                <span className="text-xs text-[#5E5570] tabular-nums shrink-0">
                  {doneCount} / {stage.lessons.length} complete
                </span>
              </div>

              <p className="text-sm text-[#5E5570] leading-relaxed">{stage.description}</p>

              <div className="divide-y divide-[#F1EBD9]">
                {stage.lessons.map((lesson) => {
                  const checked = completedIds.includes(lesson.id);
                  return (
                    <div key={lesson.id} className="py-4 flex items-start gap-4">
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => handleToggleLesson(lesson.id)}
                        aria-label={checked ? `Mark ${lesson.title} incomplete` : `Mark ${lesson.title} complete`}
                        className={`mt-0.5 w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                          checked
                            ? 'bg-[#3B2366] border-[#3B2366] text-[#6CE09C]'
                            : 'bg-[#FAF6EC] border-[#C9BDA4] hover:border-[#2563B8]'
                        }`}
                      >
                        {checked && <Check className="w-4 h-4" />}
                      </button>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm font-semibold ${checked ? 'line-through text-[#5E5570]' : 'text-[#3B2366]'}`}>
                          {lesson.title}
                        </p>
                        <p className="text-xs text-[#5E5570] mt-0.5">{lesson.description}</p>
                        <p className="text-xs text-[#5E5570] mt-1.5 tabular-nums">
                          {lesson.resourceLabel} · {lesson.duration}
                          {isSafeExternalUrl(lesson.resourceUrl) && (
                            <>
                              {' · '}
                              <a
                                href={lesson.resourceUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#2563B8] underline"
                              >
                                Open resource
                              </a>
                            </>
                          )}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="bg-[#FAF6EC] rounded-2xl p-4 text-sm">
                <p className="text-xs font-semibold text-[#2563B8] mb-1">Stage project suggestion</p>
                <p className="text-[#261E38]">{stage.projectIdea}</p>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
