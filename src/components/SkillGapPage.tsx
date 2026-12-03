import React from 'react';
import { ArrowRight, CheckCircle2, Lightbulb, PlusCircle } from 'lucide-react';
import { CAREER_ROLES } from '../data/careerData';
import { CareerOSState, CareerRoleId, PageId } from '../types/career';
import { computeDerivedMetrics } from '../utils/storage';
import { SkillReadinessDonut } from './Charts';

interface SkillGapPageProps {
  state: CareerOSState;
  onChangeGoal: (roleId: CareerRoleId) => void;
  onAddLearnedSkill: (skill: string) => void;
  onNavigate: (page: PageId) => void;
}

export const SkillGapPage: React.FC<SkillGapPageProps> = ({
  state,
  onChangeGoal,
  onAddLearnedSkill,
  onNavigate,
}) => {
  const metrics = computeDerivedMetrics(state);
  const { role, learnedSkills, missingSkills, roleSkillMatchPct } = metrics;

  return (
    <div className="space-y-6">
      {/* Header & Role Selector */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Skill Gap Analysis</h1>
          <p className="text-sm text-slate-600 mt-1">
            Compare your current skills with what is needed for{' '}
            <span className="font-semibold text-indigo-700">{role.title}</span>.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <label htmlFor="skill-gap-role" className="text-xs font-medium text-slate-600 whitespace-nowrap">
            Analyze Role:
          </label>
          <select
            id="skill-gap-role"
            value={state.profile.careerGoal}
            onChange={(e) => onChangeGoal(e.target.value as CareerRoleId)}
            className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm font-semibold bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
          >
            {CAREER_ROLES.map((r) => (
              <option key={r.id} value={r.id}>
                {r.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Visual Progress Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6">
          <h2 className="text-base font-bold text-slate-900 mb-5">Overall Skill Readiness</h2>
          <SkillReadinessDonut
            percentage={roleSkillMatchPct}
            label={`${learnedSkills.length} of ${role.requiredSkills.length} Skills Ready`}
            sublabel={
              missingSkills.length === 0
                ? 'You have every core skill listed for this role. Focus on projects and interviews!'
                : `Learn ${missingSkills.length} more core skill${
                    missingSkills.length > 1 ? 's' : ''
                  } to reach 100% readiness.`
            }
          />
        </div>

        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900 mb-4">Skill Breakdown Bar</h2>
            <div className="space-y-3">
              {role.requiredSkills.map((skill) => {
                const known = learnedSkills.includes(skill);
                return (
                  <div key={skill}>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-semibold text-slate-800">{skill}</span>
                      <span
                        className={`font-medium ${known ? 'text-emerald-700' : 'text-amber-700'}`}
                      >
                        {known ? 'Learned' : 'Missing'}
                      </span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          known
                            ? 'bg-gradient-to-r from-blue-600 to-indigo-600 w-full'
                            : 'bg-amber-300 w-1/5'
                        }`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs text-slate-500">
              Want to add more skills manually?
            </span>
            <button
              type="button"
              onClick={() => onNavigate('profile')}
              className="text-xs font-semibold text-indigo-600 hover:text-violet-700 cursor-pointer"
            >
              Update Skills in Profile →
            </button>
          </div>
        </div>
      </div>

      {/* Learned vs Missing Detailed Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Learned Skills */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-slate-900">
              Learned Skills ({learnedSkills.length})
            </h2>
            <span className="text-xs font-medium text-emerald-700">Ready for projects</span>
          </div>

          {learnedSkills.length === 0 ? (
            <div className="py-8 text-center border border-dashed border-slate-200 rounded-xl p-4">
              <p className="text-sm font-medium text-slate-700">
                No matching skills added yet for {role.title}.
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Mark skills you already know on the right or update your profile.
              </p>
            </div>
          ) : (
            <ul className="space-y-2.5">
              {learnedSkills.map((skill) => (
                <li
                  key={skill}
                  className="flex items-center justify-between p-3 rounded-xl bg-emerald-50/60 border border-emerald-100"
                >
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="text-sm font-semibold text-slate-900">{skill}</span>
                  </div>
                  <span className="text-xs text-emerald-700 font-medium">Completed</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Missing Skills + Simple Suggestions */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-slate-900">
              Missing Skills & Study Tips ({missingSkills.length})
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('roadmap')}
              className="text-xs font-semibold text-indigo-600 hover:underline cursor-pointer"
            >
              View Roadmap →
            </button>
          </div>

          {missingSkills.length === 0 ? (
            <div className="py-8 text-center bg-indigo-50/50 border border-indigo-100 rounded-xl p-5">
              <p className="text-sm font-bold text-indigo-900">
                All required skills for {role.title} are complete!
              </p>
              <p className="text-xs text-indigo-700 mt-1">
                Next step: build portfolio projects and practice interview questions.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('interview')}
                className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 text-white text-xs font-semibold cursor-pointer"
              >
                Practice Interviews
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {missingSkills.map((skill) => (
                <div
                  key={skill}
                  className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 space-y-2"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-bold text-slate-900">{skill}</span>
                    <button
                      type="button"
                      onClick={() => onAddLearnedSkill(skill)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-indigo-200 text-xs font-semibold text-indigo-700 hover:bg-indigo-50 cursor-pointer whitespace-nowrap"
                    >
                      <PlusCircle className="w-3.5 h-3.5" />
                      Mark Learned
                    </button>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed flex items-start gap-2">
                    <Lightbulb className="w-3.5 h-3.5 text-violet-600 shrink-0 mt-0.5" />
                    <span>
                      {role.skillTips[skill] ||
                        'Watch a short beginner tutorial and build one small practice example.'}
                    </span>
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
