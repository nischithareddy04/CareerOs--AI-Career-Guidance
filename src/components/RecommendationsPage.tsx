import React from 'react';
import { ArrowRight, CheckCircle2, Compass } from 'lucide-react';
import { getRoleById } from '../data/careerData';
import { CareerRecommendation, CareerRoleId, PageId } from '../types/career';

interface RecommendationsPageProps {
  recommendations: CareerRecommendation[];
  selectedGoal: CareerRoleId;
  hasCompletedAssessment: boolean;
  onSelectGoal: (roleId: CareerRoleId) => void;
  onNavigate: (page: PageId) => void;
}

export const RecommendationsPage: React.FC<RecommendationsPageProps> = ({
  recommendations,
  selectedGoal,
  hasCompletedAssessment,
  onSelectGoal,
  onNavigate,
}) => {
  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Career Recommendations</h1>
          <p className="text-sm text-slate-600 mt-1">
            {hasCompletedAssessment
              ? 'Ranked based on your Career Assessment answers and current skills.'
              : 'Explore all 7 career paths below, or take the Career Assessment for personalized scores.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('assessment')}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-50 text-indigo-700 hover:bg-indigo-100 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Compass className="w-4 h-4" />
          {hasCompletedAssessment ? 'Retake Assessment' : 'Take Assessment'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {recommendations.map((rec, index) => {
          const info = getRoleById(rec.roleId);
          const isCurrentGoal = rec.roleId === selectedGoal;

          return (
            <article
              key={rec.roleId}
              className={`bg-white rounded-2xl p-6 border transition-all flex flex-col justify-between ${
                isCurrentGoal
                  ? 'border-indigo-600 ring-1 ring-indigo-600/20'
                  : 'border-slate-200 hover:border-indigo-300'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-indigo-600">
                      Rank #{index + 1} · {isCurrentGoal ? 'Active Career Goal' : 'Recommended Role'}
                    </p>
                    <h2 className="mt-1 text-lg font-bold text-slate-900">{info.title}</h2>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-mono text-xl font-bold text-indigo-700 tabular-nums">
                      {rec.matchScore}%
                    </span>
                    <p className="text-xs text-slate-500">Match</p>
                  </div>
                </div>

                <p className="mt-3 text-sm text-slate-700 leading-relaxed">{info.description}</p>

                <div className="mt-4 pt-4 border-t border-slate-100 space-y-3">
                  <div>
                    <p className="text-xs font-semibold text-slate-800">Why this career may suit you</p>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">{rec.whyItSuits}</p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-slate-800">Required Skills</p>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                      {info.requiredSkills.join(' · ')}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-slate-800">Skills You Need to Learn</p>
                    {rec.missingSkills.length === 0 ? (
                      <p className="mt-1 text-xs font-medium text-emerald-700">
                        You already match all core skills for this role!
                      </p>
                    ) : (
                      <p className="mt-1 text-xs text-violet-700 font-medium">
                        {rec.missingSkills.join(' · ')}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onSelectGoal(rec.roleId)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    isCurrentGoal
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-gradient-to-r from-blue-600 to-violet-600 text-white hover:from-blue-700 hover:to-violet-700'
                  }`}
                >
                  {isCurrentGoal ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Selected Goal
                    </>
                  ) : (
                    'Set as My Career Goal'
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onSelectGoal(rec.roleId);
                    onNavigate('roadmap');
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-violet-700 cursor-pointer whitespace-nowrap"
                >
                  Open 90-Day Roadmap
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
