import React from 'react';
import { CareerRecommendation, RoadmapItem } from '../types/career';

interface DonutChartProps {
  percentage: number;
  label: string;
  sublabel: string;
}

export const SkillReadinessDonut: React.FC<DonutChartProps> = ({
  percentage,
  label,
  sublabel,
}) => {
  const clamped = Math.max(0, Math.min(100, percentage));
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (clamped / 100) * circumference;

  return (
    <div className="flex items-center gap-6">
      <div className="relative w-32 h-32 shrink-0 flex items-center justify-center">
        <svg className="w-32 h-32 -rotate-90" viewBox="0 0 128 128" aria-label={`${label}: ${clamped}%`}>
          <defs>
            <linearGradient id="careeros-ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4F46E5" />
              <stop offset="100%" stopColor="#7C3AED" />
            </linearGradient>
          </defs>
          <circle
            cx="64"
            cy="64"
            r={radius}
            fill="none"
            stroke="#E2E8F0"
            strokeWidth="12"
          />
          <circle
            cx="64"
            cy="64"
            r={radius}
            fill="none"
            stroke="url(#careeros-ring-grad)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-500 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-2xl font-bold text-slate-900 tabular-nums">{clamped}%</span>
          <span className="text-xs text-slate-500">Match</span>
        </div>
      </div>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-slate-900">{label}</p>
        <p className="text-sm text-slate-600 mt-1 leading-relaxed">{sublabel}</p>
      </div>
    </div>
  );
};

interface MatchBarChartProps {
  recommendations: CareerRecommendation[];
  selectedRoleId: string;
  onSelectRole?: (roleId: CareerRecommendation['roleId']) => void;
}

export const CareerMatchBarChart: React.FC<MatchBarChartProps> = ({
  recommendations,
  selectedRoleId,
  onSelectRole,
}) => {
  const topFive = recommendations.slice(0, 5);

  return (
    <div className="space-y-3.5" role="list" aria-label="Career match scores">
      {topFive.map((rec) => {
        const isSelected = rec.roleId === selectedRoleId;
        return (
          <div key={rec.roleId} role="listitem" className="group">
            <div className="flex items-center justify-between text-sm mb-1.5 gap-2">
              <button
                type="button"
                onClick={() => onSelectRole?.(rec.roleId)}
                className={`text-left font-medium transition-colors truncate ${
                  isSelected
                    ? 'text-indigo-700 font-semibold'
                    : 'text-slate-700 hover:text-indigo-600'
                }`}
              >
                {rec.title}
                {isSelected && (
                  <span className="ml-2 text-xs font-normal text-indigo-600">· Current Goal</span>
                )}
              </button>
              <span className="font-mono text-xs font-semibold text-slate-800 tabular-nums shrink-0">
                {rec.matchScore}%
              </span>
            </div>
            <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ease-out ${
                  isSelected
                    ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600'
                    : 'bg-indigo-200 group-hover:bg-indigo-300'
                }`}
                style={{ width: `${rec.matchScore}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};

interface PhaseProgressChartProps {
  items: Omit<RoadmapItem, 'completed'>[];
  completedIds: string[];
}

export const RoadmapPhaseChart: React.FC<PhaseProgressChartProps> = ({
  items,
  completedIds,
}) => {
  const phases: Array<{ key: '30' | '60' | '90'; label: string }> = [
    { key: '30', label: 'First 30 Days' },
    { key: '60', label: 'Next 60 Days' },
    { key: '90', label: 'Final 90 Days' },
  ];

  return (
    <div className="space-y-4">
      {phases.map((phase) => {
        const phaseItems = items.filter((item) => item.phase === phase.key);
        const doneCount = phaseItems.filter((item) => completedIds.includes(item.id)).length;
        const pct = phaseItems.length > 0 ? Math.round((doneCount / phaseItems.length) * 100) : 0;

        return (
          <div key={phase.key}>
            <div className="flex items-center justify-between text-sm mb-1.5">
              <span className="font-medium text-slate-700">{phase.label}</span>
              <span className="font-mono text-xs text-slate-600 tabular-nums">
                {doneCount}/{phaseItems.length} steps ({pct}%)
              </span>
            </div>
            <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 transition-all duration-500"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};
