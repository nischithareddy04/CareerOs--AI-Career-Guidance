import React, { useState } from 'react';
import { BookOpen, CheckCircle2, Circle, Code2, Flag, Wrench } from 'lucide-react';
import { CAREER_ROLES, getRoadmapForRole, getRoleById } from '../data/careerData';
import { CareerRoleId, RoadmapItemType, RoadmapPhase } from '../types/career';

interface RoadmapPageProps {
  selectedGoal: CareerRoleId;
  roadmapProgress: Record<CareerRoleId, string[]>;
  onChangeGoal: (roleId: CareerRoleId) => void;
  onToggleRoadmapItem: (roleId: CareerRoleId, itemId: string) => void;
}

const TYPE_META: Record<
  RoadmapItemType,
  { label: string; icon: React.ComponentType<{ className?: string }> }
> = {
  topic: { label: 'Topic to Learn', icon: BookOpen },
  skill: { label: 'Skill to Practice', icon: Wrench },
  project: { label: 'Project to Build', icon: Code2 },
  milestone: { label: 'Learning Milestone', icon: Flag },
};

const PHASE_TITLES: Record<RoadmapPhase, { title: string; subtitle: string }> = {
  '30': {
    title: 'First 30 Days · Build Strong Foundations',
    subtitle: 'Focus on basic concepts, daily habits, and your first mini project.',
  },
  '60': {
    title: 'Next 60 Days · Practice & Real Projects',
    subtitle: 'Apply your skills to realistic problems and strengthen core tools.',
  },
  '90': {
    title: 'Final 90 Days · Portfolio & Job Readiness',
    subtitle: 'Finish a capstone project, polish your resume, and practice interviews.',
  },
};

export const RoadmapPage: React.FC<RoadmapPageProps> = ({
  selectedGoal,
  roadmapProgress,
  onChangeGoal,
  onToggleRoadmapItem,
}) => {
  const [phaseFilter, setPhaseFilter] = useState<'all' | RoadmapPhase>('all');
  const activeRole = getRoleById(selectedGoal);
  const items = getRoadmapForRole(selectedGoal);
  const completedIds = roadmapProgress[selectedGoal] || [];

  const totalCompleted = items.filter((item) => completedIds.includes(item.id)).length;
  const totalPct = items.length > 0 ? Math.round((totalCompleted / items.length) * 100) : 0;

  const visiblePhases: RoadmapPhase[] =
    phaseFilter === 'all' ? ['30', '60', '90'] : [phaseFilter];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-slate-900">
              30 / 60 / 90-Day Career Roadmap
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Check off each activity as you finish it. Your progress saves automatically for{' '}
              <span className="font-semibold text-indigo-700">{activeRole.title}</span>.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <label htmlFor="roadmap-role" className="text-xs font-medium text-slate-600 whitespace-nowrap">
              Career Track:
            </label>
            <select
              id="roadmap-role"
              value={selectedGoal}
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

        {/* Overall Progress + Filter Tabs */}
        <div className="pt-4 border-t border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex-1 max-w-md">
            <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
              <span className="text-slate-700">Overall Roadmap Completion</span>
              <span className="font-mono text-indigo-700 tabular-nums">
                {totalCompleted}/{items.length} completed ({totalPct}%)
              </span>
            </div>
            <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-600 to-violet-600 rounded-full transition-all duration-500"
                style={{ width: `${totalPct}%` }}
              />
            </div>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl self-start">
            {(
              [
                { id: 'all', label: 'All 90 Days' },
                { id: '30', label: 'First 30 Days' },
                { id: '60', label: 'Next 60 Days' },
                { id: '90', label: 'Final 90 Days' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setPhaseFilter(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  phaseFilter === tab.id
                    ? 'bg-white text-indigo-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Phase Cards */}
      <div className="space-y-6">
        {visiblePhases.map((phase) => {
          const phaseItems = items.filter((item) => item.phase === phase);
          const phaseDone = phaseItems.filter((item) => completedIds.includes(item.id)).length;
          const phasePct =
            phaseItems.length > 0 ? Math.round((phaseDone / phaseItems.length) * 100) : 0;

          return (
            <section
              key={phase}
              className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    {PHASE_TITLES[phase].title}
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">{PHASE_TITLES[phase].subtitle}</p>
                </div>
                <span className="font-mono text-xs font-semibold text-indigo-700 tabular-nums whitespace-nowrap">
                  {phaseDone}/{phaseItems.length} steps ({phasePct}%)
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {phaseItems.map((item) => {
                  const isDone = completedIds.includes(item.id);
                  const meta = TYPE_META[item.type];
                  const Icon = meta.icon;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onToggleRoadmapItem(selectedGoal, item.id)}
                      className={`text-left p-4 rounded-xl border transition-all flex items-start gap-3.5 cursor-pointer ${
                        isDone
                          ? 'bg-indigo-50/60 border-indigo-300'
                          : 'bg-slate-50/60 border-slate-200 hover:border-indigo-300 hover:bg-white'
                      }`}
                    >
                      <div className="mt-0.5 shrink-0">
                        {isDone ? (
                          <CheckCircle2 className="w-5 h-5 text-indigo-600" />
                        ) : (
                          <Circle className="w-5 h-5 text-slate-400" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 text-xs font-medium text-indigo-700">
                          <Icon className="w-3.5 h-3.5 shrink-0" />
                          <span>{meta.label}</span>
                        </div>
                        <p
                          className={`mt-1 text-sm font-bold ${
                            isDone ? 'line-through text-slate-500' : 'text-slate-900'
                          }`}
                        >
                          {item.title}
                        </p>
                        <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
