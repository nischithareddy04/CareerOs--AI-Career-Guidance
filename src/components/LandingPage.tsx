import React, { useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Compass,
  FileText,
  Map,
  MessageSquare,
  Target,
  Trophy,
} from 'lucide-react';
import { CAREER_ROLES } from '../data/careerData';
import { CareerRoleId, PageId } from '../types/career';

interface LandingPageProps {
  studentName: string;
  hasAssessment: boolean;
  onNavigate: (page: PageId) => void;
  onSelectGoalAndExplore: (roleId: CareerRoleId) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  studentName,
  hasAssessment,
  onNavigate,
  onSelectGoalAndExplore,
}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const steps = [
    {
      num: '01.',
      title: 'Take a Simple Career Assessment',
      description:
        'Answer 6 friendly questions about your favourite subjects, interests, and skills to see which tech careers fit you best.',
      actionLabel: 'Start Assessment',
      page: 'assessment' as PageId,
      icon: Compass,
    },
    {
      num: '02.',
      title: 'Spot Your Skill Gaps Clearly',
      description:
        'Compare the skills you already have with what companies look for, plus get simple tips on what to learn next.',
      actionLabel: 'Check Skill Gaps',
      page: 'skill-gap' as PageId,
      icon: BarChart3,
    },
    {
      num: '03.',
      title: 'Follow a 30 / 60 / 90-Day Roadmap',
      description:
        'Break big career goals into clear monthly topics, practice skills, mini projects, and checkpoints.',
      actionLabel: 'View Roadmap',
      page: 'roadmap' as PageId,
      icon: Map,
    },
    {
      num: '04.',
      title: 'Practice Tasks, Resume & Interviews',
      description:
        'Complete daily learning tasks, test your resume in Demo Mode, practice interview answers, and search real job boards.',
      actionLabel: 'Open Dashboard',
      page: 'dashboard' as PageId,
      icon: Trophy,
    },
  ];

  const tools = [
    {
      title: 'Student Profile',
      desc: 'Save your college, branch, year, and skills in your browser.',
      page: 'profile' as PageId,
      icon: BookOpen,
    },
    {
      title: 'AI Career Mentor (Demo Mode)',
      desc: 'Ask common career and internship questions for instant sample guidance.',
      page: 'mentor' as PageId,
      icon: MessageSquare,
    },
    {
      title: 'Resume Analyzer (Demo Mode)',
      desc: 'Upload a PDF resume to preview sample strengths and skill tips.',
      page: 'resume' as PageId,
      icon: FileText,
    },
    {
      title: 'Interview & Daily Practice',
      desc: 'Write practice answers and check off daily learning tasks.',
      page: 'interview' as PageId,
      icon: Target,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Top Bar: strict 3-zone layout */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => onNavigate('landing')}
            className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent whitespace-nowrap shrink-0 cursor-pointer"
          >
            CareerOS
          </button>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a
              href="#how-it-works"
              className="hover:text-indigo-600 transition-colors whitespace-nowrap shrink-0"
            >
              How It Works
            </a>
            <a
              href="#career-paths"
              className="hover:text-indigo-600 transition-colors whitespace-nowrap shrink-0"
            >
              Career Paths
            </a>
            <a
              href="#student-tools"
              className="hover:text-indigo-600 transition-colors whitespace-nowrap shrink-0"
            >
              Student Tools
            </a>
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="hover:text-indigo-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Dashboard
            </button>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 rounded-lg shadow-sm transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              {studentName ? 'Open Dashboard' : 'Get Started'}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-sm font-semibold text-indigo-600 mb-3">
                  CareerOS · Student Career Planning Workspace
                </p>
                <h1
                  className="font-display font-extrabold tracking-tight text-slate-900 leading-[1.12] max-w-xl"
                  style={{ fontSize: 'clamp(2.25rem, 4vw, 3.4rem)', textWrap: 'balance' }}
                >
                  From Career Confusion to Career Clarity
                </h1>
                <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  Not sure which tech role fits you or what to study next? CareerOS helps you
                  pick the right path, spot missing skills, and follow a simple 30/60/90-day plan
                  right inside your browser.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate(hasAssessment ? 'dashboard' : 'assessment')}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 rounded-xl shadow-sm transition-all whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {hasAssessment ? 'Go to My Dashboard' : 'Take Career Assessment'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('dashboard')}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Explore Student Dashboard
                  </button>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-indigo-600" />
                    7 Career Tracks
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-indigo-600" />
                    30/60/90-Day Roadmaps
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-indigo-600" />
                    Saves Automatically in Your Browser
                  </span>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="h-full min-h-[280px] rounded-2xl overflow-hidden border border-slate-200 bg-gradient-to-br from-blue-50 via-indigo-50 to-violet-50 shadow-sm">
                  {!heroImgFailed ? (
                    <img
                      src="/src/assets/images/careeros_hero_workspace_1796281620561.jpg"
                      alt="College student reviewing career progress charts and study roadmap on a laptop"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="w-full h-full object-cover lg:h-full"
                    />
                  ) : (
                    <div className="w-full h-full p-8 flex flex-col justify-center items-center text-center">
                      <Compass className="w-12 h-12 text-indigo-600 mb-3" />
                      <p className="font-display font-bold text-lg text-slate-900">
                        Your Personal Career Workspace
                      </p>
                      <p className="text-sm text-slate-600 mt-1 max-w-sm">
                        Assessment, Skill Gap Charts, Roadmaps, Interview Prep, and Daily Tasks in
                        one place.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Four clear steps from confusion to daily action
            </h2>
            <p className="mt-3 text-slate-600 text-base">
              Everything is written in simple English so you always know what to learn and why it
              matters.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between hover:border-indigo-300 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-sm font-semibold text-indigo-600">
                        {step.num}
                      </span>
                      <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-slate-900">{step.title}</h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => onNavigate(step.page)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-violet-700 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {step.actionLabel}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Career Paths Explorer */}
        <section id="career-paths" className="bg-white border-y border-slate-200 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                  Explore 7 popular student career paths
                </h2>
                <p className="mt-2 text-slate-600 text-base">
                  Pick any career below to set it as your goal and view its skill checklist and
                  90-day plan.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('recommendations')}
                className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Compare All Careers →
              </button>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {CAREER_ROLES.map((role) => (
                <div
                  key={role.id}
                  className="bg-slate-50/70 border border-slate-200 rounded-2xl p-5 flex flex-col justify-between hover:bg-white hover:border-indigo-300 transition-all"
                >
                  <div>
                    <h3 className="text-base font-bold text-slate-900">{role.title}</h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {role.description}
                    </p>
                    <p className="mt-3 text-xs text-slate-500 leading-relaxed">
                      Key skills: {role.requiredSkills.slice(0, 4).join(' · ')}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-200/70 flex items-center justify-between">
                    <span className="text-xs text-slate-500">
                      {role.requiredSkills.length} core skills
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectGoalAndExplore(role.id)}
                      className="text-xs font-semibold text-indigo-600 hover:text-violet-700 cursor-pointer whitespace-nowrap"
                    >
                      Explore Roadmap →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Student Tools */}
        <section id="student-tools" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-700 rounded-3xl p-8 sm:p-10 text-white">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                  Everything you need to stay consistent
                </h2>
                <p className="mt-3 text-indigo-100 text-sm sm:text-base leading-relaxed">
                  All your answers, tasks, interview notes, and achievements are saved right in your
                  browser LocalStorage—no account sign-up required.
                </p>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onNavigate('dashboard')}
                    className="px-5 py-3 bg-white text-indigo-700 font-semibold text-sm rounded-xl hover:bg-indigo-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Launch Student Dashboard
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {tools.map((tool) => {
                  const Icon = tool.icon;
                  return (
                    <button
                      key={tool.title}
                      type="button"
                      onClick={() => onNavigate(tool.page)}
                      className="text-left bg-white/10 hover:bg-white/20 border border-white/20 rounded-2xl p-5 transition-colors cursor-pointer"
                    >
                      <Icon className="w-5 h-5 text-indigo-100" />
                      <h3 className="mt-3 text-base font-semibold text-white">{tool.title}</h3>
                      <p className="mt-1.5 text-xs text-indigo-100 leading-relaxed">{tool.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <p className="font-medium text-slate-700">
            CareerOS – From Career Confusion to Career Clarity
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onNavigate('assessment')}
              className="hover:text-indigo-600 cursor-pointer"
            >
              Assessment
            </button>
            <button
              type="button"
              onClick={() => onNavigate('roadmap')}
              className="hover:text-indigo-600 cursor-pointer"
            >
              Roadmap
            </button>
            <button
              type="button"
              onClick={() => onNavigate('jobs')}
              className="hover:text-indigo-600 cursor-pointer"
            >
              Jobs & Internships
            </button>
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="hover:text-indigo-600 cursor-pointer"
            >
              Dashboard
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
