import React from 'react';
import {
  ArrowRight,
  Award,
  BarChart3,
  Briefcase,
  CheckSquare,
  Compass,
  FileText,
  Flame,
  Map,
  MessageSquare,
  Mic,
  Target,
  User,
} from 'lucide-react';
import { CAREER_ROLES, getRoadmapForRole } from '../data/careerData';
import { CareerOSState, CareerRoleId, PageId } from '../types/career';
import { computeDerivedMetrics } from '../utils/storage';
import { CareerMatchBarChart, RoadmapPhaseChart, SkillReadinessDonut } from './Charts';

interface DashboardPageProps {
  state: CareerOSState;
  onNavigate: (page: PageId) => void;
  onChangeGoal: (roleId: CareerRoleId) => void;
  onToggleTask: (taskId: string) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  state,
  onNavigate,
  onChangeGoal,
  onToggleTask,
}) => {
  const metrics = computeDerivedMetrics(state);
  const roadmapItems = getRoadmapForRole(state.profile.careerGoal);
  const completedRoadmapIds = state.roadmapProgress[state.profile.careerGoal] || [];
  const tasks = state.dailyTasks[state.profile.careerGoal] || [];

  const quickActions: Array<{
    title: string;
    subtitle: string;
    page: PageId;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    {
      title: 'Edit Profile',
      subtitle: 'Update college & skills',
      page: 'profile',
      icon: User,
    },
    {
      title: 'Career Assessment',
      subtitle: state.assessment.completedAt ? 'Retake quiz anytime' : 'Take 6-step quiz',
      page: 'assessment',
      icon: Compass,
    },
    {
      title: 'Recommendations',
      subtitle: 'Compare 7 career tracks',
      page: 'recommendations',
      icon: Target,
    },
    {
      title: 'Skill Gap Analysis',
      subtitle: `${metrics.missingSkills.length} skills to learn`,
      page: 'skill-gap',
      icon: BarChart3,
    },
    {
      title: '30/60/90 Roadmap',
      subtitle: `${metrics.roadmapPct}% completed`,
      page: 'roadmap',
      icon: Map,
    },
    {
      title: 'AI Career Mentor',
      subtitle: 'Demo Mode Q&A chat',
      page: 'mentor',
      icon: MessageSquare,
    },
    {
      title: 'Resume Analyzer',
      subtitle: state.resumeAnalysis ? `Demo score: ${state.resumeAnalysis.score}%` : 'Upload PDF (Demo)',
      page: 'resume',
      icon: FileText,
    },
    {
      title: 'Interview Prep',
      subtitle: 'Practice & save answers',
      page: 'interview',
      icon: Mic,
    },
    {
      title: 'Daily Tasks',
      subtitle: `${metrics.pendingTasksCount} pending today`,
      page: 'tasks',
      icon: CheckSquare,
    },
    {
      title: 'Jobs & Internships',
      subtitle: 'Search real job boards',
      page: 'jobs',
      icon: Briefcase,
    },
    {
      title: 'Achievements',
      subtitle: `${metrics.unlockedBadgesCount}/${metrics.badges.length} badges earned`,
      page: 'achievements',
      icon: Award,
    },
  ];

  const displayName = state.profile.name.trim() || 'Student';

  return (
    <div className="space-y-8">
      {/* Welcome Banner & Active Career Goal Selector */}
      <section className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 rounded-2xl p-6 sm:p-8 text-white shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <p className="text-indigo-100 text-sm font-medium">
              {state.profile.college
                ? `${state.profile.college} · ${state.profile.year}`
                : 'Personal Student Workspace'}
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight">
              Welcome back, {displayName}
            </h1>
            <p className="mt-2 text-sm sm:text-base text-indigo-100 max-w-2xl">
              Your selected career goal is{' '}
              <span className="font-semibold text-white">{metrics.role.title}</span>. Track your
              skills, follow your 90-day roadmap, and finish today&apos;s small steps.
            </p>
          </div>

          <div className="bg-white/10 border border-white/20 rounded-xl p-4 min-w-[260px]">
            <label
              htmlFor="dashboard-goal-select"
              className="block text-xs font-medium text-indigo-100 mb-1.5"
            >
              Selected Career Goal
            </label>
            <select
              id="dashboard-goal-select"
              value={state.profile.careerGoal}
              onChange={(e) => onChangeGoal(e.target.value as CareerRoleId)}
              className="w-full px-3 py-2 rounded-lg bg-white text-slate-900 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-white cursor-pointer"
            >
              {CAREER_ROLES.map((role) => (
                <option key={role.id} value={role.id}>
                  {role.title}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Primary KPI Strip */}
      <section aria-label="Career progress summary">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <p className="text-xs font-medium text-slate-500">Skills Learned</p>
            <p className="mt-2 text-2xl font-bold text-slate-900 tabular-nums">
              {metrics.totalSkillsLearned}
            </p>
            <p className="mt-1 text-xs text-indigo-600 font-medium">
              {metrics.learnedSkills.length}/{metrics.role.requiredSkills.length} match goal
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <p className="text-xs font-medium text-slate-500">Missing Skills</p>
            <p className="mt-2 text-2xl font-bold text-slate-900 tabular-nums">
              {metrics.missingSkills.length}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('skill-gap')}
              className="mt-1 text-xs text-indigo-600 hover:underline font-medium cursor-pointer"
            >
              See what to learn →
            </button>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <p className="text-xs font-medium text-slate-500">Roadmap Progress</p>
            <p className="mt-2 text-2xl font-bold text-slate-900 tabular-nums">
              {metrics.roadmapPct}%
            </p>
            <p className="mt-1 text-xs text-slate-500 tabular-nums">
              {metrics.completedRoadmapCount}/{metrics.totalRoadmapCount} steps done
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <p className="text-xs font-medium text-slate-500">Daily Tasks</p>
            <p className="mt-2 text-2xl font-bold text-slate-900 tabular-nums">
              {metrics.completedTasksCount}/{metrics.totalTasksCount}
            </p>
            <p className="mt-1 text-xs text-slate-500 tabular-nums">
              {metrics.pendingTasksCount} pending today
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <p className="text-xs font-medium text-slate-500">Resume Score (Demo)</p>
            <p className="mt-2 text-2xl font-bold text-slate-900 tabular-nums">
              {state.resumeAnalysis ? `${state.resumeAnalysis.score}%` : '—'}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('resume')}
              className="mt-1 text-xs text-indigo-600 hover:underline font-medium cursor-pointer"
            >
              {state.resumeAnalysis ? 'View Demo Review →' : 'Upload PDF Resume →'}
            </button>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <p className="text-xs font-medium text-slate-500">Learning Streak</p>
            <p className="mt-2 text-2xl font-bold text-slate-900 tabular-nums flex items-center gap-1.5">
              {state.achievements.streakDays}d
              <Flame className="w-5 h-5 text-violet-600" />
            </p>
            <p className="mt-1 text-xs text-slate-500 tabular-nums">
              {metrics.unlockedBadgesCount} badges unlocked
            </p>
          </div>
        </div>
      </section>

      {/* Main Analytics Row */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Skill Readiness & Missing Skills */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-4 mb-5">
              <h2 className="text-base font-bold text-slate-900">Goal Skill Readiness</h2>
              <button
                type="button"
                onClick={() => onNavigate('skill-gap')}
                className="text-xs font-semibold text-indigo-600 hover:text-violet-700 cursor-pointer whitespace-nowrap"
              >
                Full Analysis →
              </button>
            </div>

            <SkillReadinessDonut
              percentage={metrics.roleSkillMatchPct}
              label={`${metrics.role.title} Fit`}
              sublabel={`You have ${metrics.learnedSkills.length} of ${metrics.role.requiredSkills.length} core skills required for entry-level roles.`}
            />

            <div className="mt-6 pt-5 border-t border-slate-100">
              <p className="text-xs font-semibold text-slate-700 mb-2">
                Next skills to learn for {metrics.role.shortTitle}:
              </p>
              {metrics.missingSkills.length === 0 ? (
                <p className="text-sm text-emerald-700 font-medium">
                  Awesome! You have all required core skills for this track.
                </p>
              ) : (
                <p className="text-sm text-slate-600 leading-relaxed">
                  {metrics.missingSkills.join(' · ')}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Recommended Careers Chart */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6">
          <div className="flex items-center justify-between gap-4 mb-5">
            <div>
              <h2 className="text-base font-bold text-slate-900">Recommended Career Roles</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Click any career name to switch your active goal
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('recommendations')}
              className="text-xs font-semibold text-indigo-600 hover:text-violet-700 cursor-pointer whitespace-nowrap"
            >
              See Details →
            </button>
          </div>

          <CareerMatchBarChart
            recommendations={state.recommendations}
            selectedRoleId={state.profile.careerGoal}
            onSelectRole={onChangeGoal}
          />
        </div>
      </section>

      {/* Roadmap Progress + Today's Tasks + Recent Achievements */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-6">
          <div className="flex items-center justify-between gap-4 mb-5">
            <h2 className="text-base font-bold text-slate-900">30/60/90-Day Roadmap</h2>
            <button
              type="button"
              onClick={() => onNavigate('roadmap')}
              className="text-xs font-semibold text-indigo-600 hover:text-violet-700 cursor-pointer whitespace-nowrap"
            >
              Open Plan →
            </button>
          </div>
          <RoadmapPhaseChart items={roadmapItems} completedIds={completedRoadmapIds} />
        </div>

        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-6">
          <div className="flex items-center justify-between gap-4 mb-4">
            <h2 className="text-base font-bold text-slate-900">Today&apos;s Learning Tasks</h2>
            <button
              type="button"
              onClick={() => onNavigate('tasks')}
              className="text-xs font-semibold text-indigo-600 hover:text-violet-700 cursor-pointer whitespace-nowrap"
            >
              Manage All →
            </button>
          </div>
          <div className="space-y-2.5">
            {tasks.slice(0, 4).map((task) => (
              <label
                key={task.id}
                className="flex items-start gap-3 p-2.5 rounded-xl border border-slate-100 hover:bg-slate-50 cursor-pointer transition-colors"
              >
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => onToggleTask(task.id)}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                />
                <div className="min-w-0 flex-1">
                  <p
                    className={`text-sm font-medium ${
                      task.completed ? 'line-through text-slate-400' : 'text-slate-800'
                    }`}
                  >
                    {task.title}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {task.category} · {task.minutes} mins
                  </p>
                </div>
              </label>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-6">
          <div className="flex items-center justify-between gap-4 mb-4">
            <h2 className="text-base font-bold text-slate-900">Recent Achievements</h2>
            <button
              type="button"
              onClick={() => onNavigate('achievements')}
              className="text-xs font-semibold text-indigo-600 hover:text-violet-700 cursor-pointer whitespace-nowrap"
            >
              All Badges →
            </button>
          </div>
          <div className="space-y-3">
            {metrics.badges.slice(0, 4).map((badge) => (
              <div
                key={badge.id}
                className="flex items-center justify-between gap-3 py-2 border-b border-slate-100 last:border-b-0"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-800 truncate">{badge.title}</p>
                  <p className="text-xs text-slate-500 truncate">{badge.progressText}</p>
                </div>
                <span
                  className={`text-xs font-semibold whitespace-nowrap shrink-0 ${
                    badge.unlocked ? 'text-indigo-600' : 'text-slate-400'
                  }`}
                >
                  {badge.unlocked ? 'Unlocked' : 'In progress'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Access to All Features */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-slate-900">Quick Access to All Tools</h2>
          <p className="text-xs text-slate-500">Every tool saves automatically to your browser</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3.5">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.page}
                type="button"
                onClick={() => onNavigate(action.page)}
                className="group bg-white border border-slate-200 hover:border-indigo-300 rounded-xl p-4 text-left transition-all flex items-center justify-between gap-3 cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900 truncate">{action.title}</p>
                    <p className="text-xs text-slate-500 truncate">{action.subtitle}</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 shrink-0 transition-colors" />
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
