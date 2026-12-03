import React, { useState } from 'react';
import { CheckCircle2, Circle, Plus, RefreshCw, Trash2 } from 'lucide-react';
import { getRoleById } from '../data/careerData';
import { CareerRoleId, DailyTask } from '../types/career';

interface TasksPageProps {
  careerGoal: CareerRoleId;
  tasks: DailyTask[];
  onToggleTask: (taskId: string) => void;
  onAddTask: (title: string, category: DailyTask['category'], minutes: number) => void;
  onDeleteTask: (taskId: string) => void;
  onRegenerateTasks: () => void;
}

export const TasksPage: React.FC<TasksPageProps> = ({
  careerGoal,
  tasks,
  onToggleTask,
  onAddTask,
  onDeleteTask,
  onRegenerateTasks,
}) => {
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<DailyTask['category']>('Practice');
  const [newMinutes, setNewMinutes] = useState(20);
  const [errorMsg, setErrorMsg] = useState('');

  const role = getRoleById(careerGoal);
  const completedCount = tasks.filter((t) => t.completed).length;
  const pendingCount = tasks.length - completedCount;
  const pct = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  const filteredTasks = tasks.filter((t) => {
    if (filter === 'pending') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!newTitle.trim()) {
      setErrorMsg('Please type a task name before adding.');
      return;
    }
    onAddTask(newTitle.trim(), newCategory, Number(newMinutes) || 20);
    setNewTitle('');
  };

  return (
    <div className="max-w-4xl space-y-6">
      {/* Header & Progress */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-slate-900">Daily Learning Tasks</h1>
            <p className="text-sm text-slate-600 mt-1">
              Small daily steps tailored for your{' '}
              <span className="font-semibold text-indigo-700">{role.title}</span> goal.
            </p>
          </div>
          <button
            type="button"
            onClick={onRegenerateTasks}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap self-start sm:self-center"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Reset Role Tasks
          </button>
        </div>

        <div>
          <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
            <span className="text-slate-700">
              {completedCount} completed · {pendingCount} pending
            </span>
            <span className="font-mono text-indigo-700 tabular-nums">{pct}%</span>
          </div>
          <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-600 to-violet-600 rounded-full transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Add Custom Task */}
      <form
        onSubmit={handleAdd}
        className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3"
      >
        <p className="text-sm font-bold text-slate-900">Add Your Own Task</p>
        {errorMsg && <p className="text-xs font-medium text-rose-600">{errorMsg}</p>}
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={newTitle}
            onChange={(e) => {
              setNewTitle(e.target.value);
              setErrorMsg('');
            }}
            placeholder="e.g. Watch a 15-min tutorial on Flexbox"
            className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <select
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value as DailyTask['category'])}
            className="px-3 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
          >
            <option value="Learn">Learn</option>
            <option value="Practice">Practice</option>
            <option value="Build">Build</option>
            <option value="Career">Career</option>
          </select>
          <select
            value={newMinutes}
            onChange={(e) => setNewMinutes(Number(e.target.value))}
            className="px-3 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
          >
            <option value={15}>15 mins</option>
            <option value={25}>25 mins</option>
            <option value={35}>35 mins</option>
            <option value={45}>45 mins</option>
          </select>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white text-sm font-semibold cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            Add Task
          </button>
        </div>
      </form>

      {/* Filter Tabs + Task List */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <h2 className="text-base font-bold text-slate-900">Task List</h2>
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
            {(
              [
                { id: 'all', label: `All (${tasks.length})` },
                { id: 'pending', label: `Pending (${pendingCount})` },
                { id: 'completed', label: `Completed (${completedCount})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  filter === tab.id
                    ? 'bg-white text-indigo-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {filteredTasks.length === 0 ? (
          <div className="py-10 text-center border border-dashed border-slate-200 rounded-xl p-4">
            <p className="text-sm font-semibold text-slate-700">No tasks in this view</p>
            <p className="text-xs text-slate-500 mt-1">
              {filter === 'pending'
                ? 'Awesome! You finished all your pending tasks for today.'
                : 'Add a task above or switch tabs to see your task list.'}
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {filteredTasks.map((task) => (
              <div
                key={task.id}
                className={`p-4 rounded-xl border flex items-center justify-between gap-3 transition-colors ${
                  task.completed
                    ? 'bg-indigo-50/50 border-indigo-200'
                    : 'bg-slate-50/60 border-slate-200 hover:bg-white'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onToggleTask(task.id)}
                  className="flex items-start gap-3 text-left flex-1 min-w-0 cursor-pointer"
                >
                  <div className="mt-0.5 shrink-0">
                    {task.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-indigo-600" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-400" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p
                      className={`text-sm font-semibold ${
                        task.completed ? 'line-through text-slate-500' : 'text-slate-900'
                      }`}
                    >
                      {task.title}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {task.category} · {task.minutes} mins
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onDeleteTask(task.id)}
                  aria-label={`Remove task ${task.title}`}
                  className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
