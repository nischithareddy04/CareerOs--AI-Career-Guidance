import React, { useState } from 'react';
import {
  Award,
  BarChart3,
  Briefcase,
  CheckSquare,
  Compass,
  FileText,
  Home,
  LayoutDashboard,
  Map,
  Menu,
  MessageSquare,
  Mic,
  RotateCcw,
  Target,
  User,
  X,
} from 'lucide-react';
import { getRoleById } from '../data/careerData';
import { CareerRoleId, PageId } from '../types/career';

interface AppShellProps {
  currentPage: PageId;
  studentName: string;
  careerGoal: CareerRoleId;
  onNavigate: (page: PageId) => void;
  onResetAll: () => void;
  children: React.ReactNode;
}

const NAV_GROUPS: Array<{
  label: string;
  items: Array<{
    id: PageId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }>;
}> = [
  {
    label: 'Overview',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'profile', label: 'Student Profile', icon: User },
    ],
  },
  {
    label: 'Career Clarity',
    items: [
      { id: 'assessment', label: 'Career Assessment', icon: Compass },
      { id: 'recommendations', label: 'Recommendations', icon: Target },
      { id: 'skill-gap', label: 'Skill Gap Analysis', icon: BarChart3 },
      { id: 'roadmap', label: '30/60/90 Roadmap', icon: Map },
    ],
  },
  {
    label: 'Practice & Tools',
    items: [
      { id: 'mentor', label: 'AI Career Mentor', icon: MessageSquare },
      { id: 'resume', label: 'Resume Analyzer', icon: FileText },
      { id: 'interview', label: 'Interview Prep', icon: Mic },
      { id: 'tasks', label: 'Daily Tasks', icon: CheckSquare },
      { id: 'jobs', label: 'Jobs & Internships', icon: Briefcase },
      { id: 'achievements', label: 'Achievements', icon: Award },
    ],
  },
];

const PAGE_TITLES: Record<PageId, string> = {
  landing: 'Home',
  dashboard: 'Student Dashboard',
  profile: 'Student Profile',
  assessment: 'Career Assessment',
  recommendations: 'Career Recommendations',
  'skill-gap': 'Skill Gap Analysis',
  roadmap: 'Personalized 30/60/90-Day Roadmap',
  mentor: 'AI Career Mentor (Demo Mode)',
  resume: 'AI Resume Analyzer (Demo Mode)',
  interview: 'Interview Preparation',
  tasks: 'Daily Learning Tasks',
  jobs: 'Job & Internship Finder',
  achievements: 'Achievement Tracker',
};

export const AppShell: React.FC<AppShellProps> = ({
  currentPage,
  studentName,
  careerGoal,
  onNavigate,
  onResetAll,
  children,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);

  const activeRole = getRoleById(careerGoal);

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white border-r border-slate-200">
      {/* Sidebar Brand */}
      <div className="h-16 px-5 border-b border-slate-200 flex items-center justify-between gap-2 shrink-0">
        <button
          type="button"
          onClick={() => handleNavClick('landing')}
          className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent cursor-pointer whitespace-nowrap"
        >
          CareerOS
        </button>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          className="lg:hidden p-2 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
          aria-label="Close navigation menu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6" aria-label="Sidebar Navigation">
        {NAV_GROUPS.map((group) => (
          <div key={group.label}>
            <p className="px-3 text-xs font-semibold text-slate-400 mb-2">{group.label}</p>
            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-sm'
                        : 'text-slate-700 hover:bg-indigo-50/70 hover:text-indigo-700'
                    }`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        <div className="pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={() => handleNavClick('landing')}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Home className="w-4 h-4 text-slate-500 shrink-0" />
            <span>Landing Page</span>
          </button>
        </div>
      </nav>

      {/* Bottom Student Summary */}
      <div className="p-4 border-t border-slate-200 bg-slate-50/60 shrink-0">
        <button
          type="button"
          onClick={() => handleNavClick('profile')}
          className="w-full flex items-center gap-3 text-left hover:bg-white p-2 rounded-xl transition-colors cursor-pointer"
        >
          <div className="w-9 h-9 rounded-full overflow-hidden border border-indigo-200 bg-indigo-100 shrink-0 flex items-center justify-center">
            {!avatarFailed ? (
              <img
                src="/src/assets/images/student_profile_avatar_1796281621202.jpg"
                alt="Student profile avatar"
                referrerPolicy="no-referrer"
                onError={() => setAvatarFailed(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <User className="w-4 h-4 text-indigo-600" />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-slate-900 truncate">
              {studentName.trim() || 'Student Profile'}
            </p>
            <p className="text-xs text-indigo-600 truncate">{activeRole.shortTitle}</p>
          </div>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-72 max-w-[85vw] h-full z-10">{sidebarContent}</div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Workspace Top Header */}
        <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 -ml-2 rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0">
              <button
                type="button"
                onClick={() => onNavigate('dashboard')}
                className="text-slate-500 hover:text-indigo-600 hidden sm:inline whitespace-nowrap cursor-pointer"
              >
                CareerOS
              </button>
              <span className="text-slate-300 hidden sm:inline">/</span>
              <span className="font-semibold text-slate-900 truncate">
                {PAGE_TITLES[currentPage]}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setShowResetConfirm(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-600 hover:text-rose-600 hover:bg-rose-50 border border-slate-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Data
            </button>
          </div>
        </header>

        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {children}
        </main>
      </div>

      {/* Reset Confirmation Modal */}
      {showResetConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-modal-title"
        >
          <div className="bg-white border border-slate-200 rounded-2xl max-w-md w-full p-6 shadow-xl">
            <h2 id="reset-modal-title" className="text-lg font-bold text-slate-900">
              Reset all saved CareerOS data?
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              This will clear your profile details, assessment answers, roadmap progress, daily
              tasks, interview answers, and achievements from browser LocalStorage.
            </p>
            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowResetConfirm(false)}
                className="px-4 py-2 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  setShowResetConfirm(false);
                }}
                className="px-4 py-2 text-sm font-semibold text-white bg-rose-600 hover:bg-rose-700 rounded-lg transition-colors cursor-pointer"
              >
                Yes, Reset Everything
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
