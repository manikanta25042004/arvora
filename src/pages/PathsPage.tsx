import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { CategoryArt } from '../components/CategoryArt';
import { useAuth } from '../context/AuthContext';
import { getTotalLessons, LEARNING_PATHS } from '../data/catalog';
import type { EnrollmentRecord } from '../lib/types';
import { fetchUserEnrollments } from '../services/arvoraApi';

export const PathsPage: React.FC = () => {
  const { user } = useAuth();
  const [enrollments, setEnrollments] = useState<EnrollmentRecord[]>([]);

  useEffect(() => {
    if (!user || !user.emailVerified) {
      setEnrollments([]);
      return;
    }
    let active = true;
    fetchUserEnrollments(user.uid)
      .then((list) => {
        if (active) setEnrollments(list);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [user]);

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 space-y-12">
      <div className="max-w-2xl space-y-3">
        <p className="text-xs font-medium text-[#2563B8]">Learning Paths</p>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#3B2366]">
          Stage-by-stage roadmaps built for beginners.
        </h1>
        <p className="text-base text-[#5E5570] leading-relaxed">
          Enroll in any roadmap to track completed lessons, build practical projects, and save your steady progress to your ARVORA student account.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {LEARNING_PATHS.map((path) => {
          const enrollment = enrollments.find((e) => e.pathId === path.slug);
          const total = getTotalLessons(path);
          return (
            <Link
              key={path.slug}
              to={`/paths/${path.slug}`}
              className="group bg-white border border-[#E0D6BF] rounded-2xl overflow-hidden flex flex-col hover:border-[#2563B8] transition-colors"
            >
              <CategoryArt
                title={path.title}
                image={path.image}
                tone={path.artTone}
                motif={path.slug === 'python-developer' ? 'grid' : path.slug === 'entrepreneur' ? 'compass' : 'layers'}
                aspectClass="aspect-[16/10]"
              />
              <div className="p-6 flex-1 flex flex-col space-y-3">
                <p className="text-xs text-[#5E5570] tabular-nums">
                  {path.level} · {path.stages.length} stages · {total} lessons
                </p>
                <h2 className="text-xl font-bold text-[#3B2366] group-hover:text-[#2563B8] transition-colors">
                  {path.title}
                </h2>
                <p className="text-sm text-[#5E5570] leading-relaxed flex-1">{path.summary}</p>
                {enrollment && (
                  <div className="pt-2 space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-medium text-[#3B2366] tabular-nums">
                      <span>Enrolled progress</span>
                      <span>{enrollment.progressPercent}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-[#F1EBD9] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#2563B8] rounded-full"
                        style={{ width: `${enrollment.progressPercent}%` }}
                      />
                    </div>
                  </div>
                )}
                <div className="pt-3 border-t border-[#F1EBD9] flex items-center justify-between text-xs font-semibold text-[#3B2366]">
                  <span>{enrollment ? 'Continue roadmap' : 'Start learning path'}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#2563B8]" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
