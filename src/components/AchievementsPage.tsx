import React from 'react';
import { Award, BookOpen, CheckCircle2, Code2, Flame, Minus, Plus } from 'lucide-react';
import { CareerOSState } from '../types/career';
import { computeDerivedMetrics } from '../utils/storage';

interface AchievementsPageProps {
  state: CareerOSState;
  onUpdateCounter: (field: 'completedCourses' | 'completedProjects', delta: number) => void;
  onCheckInStreak: () => void;
}

export const AchievementsPage: React.FC<AchievementsPageProps> = ({
  state,
  onUpdateCounter,
  onCheckInStreak,
}) => {
  const metrics = computeDerivedMetrics(state);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Achievement Tracker</h1>
          <p className="text-sm text-slate-600 mt-1">
            Celebrate your learning progress across courses, projects, skills, milestones, and
            daily streaks.
          </p>
        </div>

        <button
          type="button"
          onClick={onCheckInStreak}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white text-sm font-semibold cursor-pointer whitespace-nowrap self-start sm:self-center"
        >
          <Flame className="w-4 h-4" />
          Log Daily Study Check-In
        </button>
      </div>

      {/* Tracked Counters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Completed Courses */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-slate-500">Completed Courses</p>
            <BookOpen className="w-4 h-4 text-indigo-600" />
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-900 tabular-nums">
            {state.achievements.completedCourses}
          </p>
          <div className="mt-4 flex items-center gap-2">
            <button
              type="button"
              onClick={() => onUpdateCounter('completedCourses', -1)}
              aria-label="Decrease completed courses"
              className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onUpdateCounter('completedCourses', 1)}
              aria-label="Increase completed courses"
              className="p-1.5 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-700 hover:bg-indigo-100 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Completed Projects */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-slate-500">Completed Projects</p>
            <Code2 className="w-4 h-4 text-violet-600" />
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-900 tabular-nums">
            {state.achievements.completedProjects}
          </p>
          <div className="mt-4 flex items-center gap-2">
            <button
              type="button"
              onClick={() => onUpdateCounter('completedProjects', -1)}
              aria-label="Decrease completed projects"
              className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onUpdateCounter('completedProjects', 1)}
              aria-label="Increase completed projects"
              className="p-1.5 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-700 hover:bg-indigo-100 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Learned Skills */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <p className="text-xs font-semibold text-slate-500">Learned Skills</p>
          <p className="mt-3 text-3xl font-bold text-slate-900 tabular-nums">
            {metrics.totalSkillsLearned}
          </p>
          <p className="mt-3 text-xs text-slate-500">
            {metrics.learnedSkills.length}/{metrics.role.requiredSkills.length} match current goal
          </p>
        </div>

        {/* Roadmap Milestones */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <p className="text-xs font-semibold text-slate-500">Roadmap Milestones</p>
          <p className="mt-3 text-3xl font-bold text-slate-900 tabular-nums">
            {metrics.completedRoadmapMilestones}
          </p>
          <p className="mt-3 text-xs text-slate-500">
            {metrics.completedRoadmapCount}/{metrics.totalRoadmapCount} total roadmap steps
          </p>
        </div>

        {/* Daily Streak */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-slate-500">Daily Streak</p>
            <Flame className="w-4 h-4 text-violet-600" />
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-900 tabular-nums">
            {state.achievements.streakDays} days
          </p>
          <p className="mt-3 text-xs text-slate-500">
            Last active: {state.achievements.lastActivityDate}
          </p>
        </div>
      </div>

      {/* Achievement Badges */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">Achievement Badges</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Unlock badges automatically as you build your profile, finish tasks, and complete
              milestones.
            </p>
          </div>
          <span className="font-mono text-sm font-bold text-indigo-700 tabular-nums whitespace-nowrap">
            {metrics.unlockedBadgesCount}/{metrics.badges.length} Unlocked
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {metrics.badges.map((badge) => (
            <div
              key={badge.id}
              className={`rounded-2xl p-5 border transition-colors ${
                badge.unlocked
                  ? 'bg-indigo-50/60 border-indigo-300'
                  : 'bg-slate-50/70 border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    badge.unlocked
                      ? 'bg-gradient-to-br from-blue-600 to-violet-600 text-white'
                      : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {badge.unlocked ? (
                    <CheckCircle2 className="w-5 h-5" />
                  ) : (
                    <Award className="w-5 h-5" />
                  )}
                </div>
                <span
                  className={`text-xs font-semibold ${
                    badge.unlocked ? 'text-indigo-700' : 'text-slate-500'
                  }`}
                >
                  {badge.unlocked ? 'Unlocked' : 'Locked'}
                </span>
              </div>

              <h3 className="mt-4 text-base font-bold text-slate-900">{badge.title}</h3>
              <p className="mt-1 text-xs text-slate-600 leading-relaxed">{badge.description}</p>
              <p className="mt-3 text-xs font-mono font-medium text-indigo-700 tabular-nums">
                {badge.progressText}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
