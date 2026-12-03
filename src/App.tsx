import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AchievementsPage } from './components/AchievementsPage';
import { AppShell } from './components/AppShell';
import { AssessmentPage } from './components/AssessmentPage';
import { DashboardPage } from './components/DashboardPage';
import { InterviewPage } from './components/InterviewPage';
import { JobsPage } from './components/JobsPage';
import { LandingPage } from './components/LandingPage';
import { MentorPage } from './components/MentorPage';
import { ProfilePage } from './components/ProfilePage';
import { RecommendationsPage } from './components/RecommendationsPage';
import { ResumePage } from './components/ResumePage';
import { RoadmapPage } from './components/RoadmapPage';
import { SkillGapPage } from './components/SkillGapPage';
import { TasksPage } from './components/TasksPage';
import { calculateRecommendations, getDefaultTasksForRole } from './data/careerData';
import {
  AssessmentAnswers,
  CareerOSState,
  CareerRecommendation,
  CareerRoleId,
  ChatMessage,
  DailyTask,
  PageId,
  ResumeAnalysis,
  StudentProfile,
} from './types/career';
import {
  computeDerivedMetrics,
  getTodayDateString,
  loadCareerOSState,
  resetCareerOSState,
  saveCareerOSState,
} from './utils/storage';

export default function App() {
  const [state, setState] = useState<CareerOSState>(() => loadCareerOSState());
  const [currentPage, setCurrentPage] = useState<PageId>('landing');
  const [bannerNotice, setBannerNotice] = useState<string>('');

  useEffect(() => {
    saveCareerOSState(state);
  }, [state]);

  const showNotice = (msg: string) => {
    setBannerNotice(msg);
    setTimeout(() => {
      setBannerNotice((prev) => (prev === msg ? '' : prev));
    }, 3000);
  };

  const navigateTo = (page: PageId) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveProfile = (updatedProfile: StudentProfile) => {
    setState((prev) => ({
      ...prev,
      profile: updatedProfile,
      recommendations: calculateRecommendations(prev.assessment, updatedProfile.skills),
    }));
    showNotice('Student profile saved.');
  };

  const handleChangeGoal = (roleId: CareerRoleId) => {
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        careerGoal: roleId,
      },
    }));
    showNotice('Career goal updated.');
  };

  const handleSelectGoalAndExplore = (roleId: CareerRoleId) => {
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        careerGoal: roleId,
      },
    }));
    navigateTo('roadmap');
  };

  const handleCompleteAssessment = (
    answers: AssessmentAnswers,
    recommendations: CareerRecommendation[]
  ) => {
    setState((prev) => {
      const mergedSkills = Array.from(
        new Set([...prev.profile.skills, ...answers.currentSkills])
      );
      return {
        ...prev,
        assessment: answers,
        recommendations,
        profile: {
          ...prev.profile,
          skills: mergedSkills,
        },
      };
    });
    showNotice('Career assessment saved!');
  };

  const handleAddLearnedSkill = (skill: string) => {
    setState((prev) => {
      if (prev.profile.skills.some((s) => s.toLowerCase() === skill.toLowerCase())) {
        return prev;
      }
      const nextSkills = [...prev.profile.skills, skill];
      return {
        ...prev,
        profile: {
          ...prev.profile,
          skills: nextSkills,
        },
        recommendations: calculateRecommendations(prev.assessment, nextSkills),
      };
    });
    showNotice(`Added "${skill}" to your learned skills.`);
  };

  const handleToggleRoadmapItem = (roleId: CareerRoleId, itemId: string) => {
    setState((prev) => {
      const existing = prev.roadmapProgress[roleId] || [];
      const isRemoving = existing.includes(itemId);
      const updatedIds = isRemoving
        ? existing.filter((id) => id !== itemId)
        : [...existing, itemId];

      return {
        ...prev,
        roadmapProgress: {
          ...prev.roadmapProgress,
          [roleId]: updatedIds,
        },
        achievements: {
          ...prev.achievements,
          lastActivityDate: getTodayDateString(),
        },
      };
    });
  };

  const handleAddMentorMessages = (newMsgs: ChatMessage[]) => {
    setState((prev) => ({
      ...prev,
      mentorMessages: [...prev.mentorMessages, ...newMsgs],
    }));
  };

  const handleClearMentorChat = () => {
    setState((prev) => ({
      ...prev,
      mentorMessages: [
        {
          id: `mentor-reset-${Date.now()}`,
          sender: 'mentor',
          text: 'Chat cleared! Ask me any question about skills, projects, resumes, or internships in Demo Mode.',
          timestamp: 'Just now',
        },
      ],
    }));
  };

  const handleSaveResumeAnalysis = (analysis: ResumeAnalysis | null) => {
    setState((prev) => ({
      ...prev,
      resumeAnalysis: analysis,
    }));
    if (analysis) {
      showNotice('Demo Mode resume review updated.');
    }
  };

  const handleSaveInterviewAnswer = (questionId: string, answer: string) => {
    setState((prev) => ({
      ...prev,
      interviewAnswers: {
        ...prev.interviewAnswers,
        [questionId]: {
          questionId,
          answer,
          savedAt: new Date().toISOString(),
        },
      },
    }));
  };

  const handleToggleTask = (taskId: string) => {
    const roleId = state.profile.careerGoal;
    setState((prev) => {
      const currentTasks = prev.dailyTasks[roleId] || [];
      const updatedTasks = currentTasks.map((t) =>
        t.id === taskId ? { ...t, completed: !t.completed } : t
      );
      return {
        ...prev,
        dailyTasks: {
          ...prev.dailyTasks,
          [roleId]: updatedTasks,
        },
        achievements: {
          ...prev.achievements,
          lastActivityDate: getTodayDateString(),
        },
      };
    });
  };

  const handleAddTask = (
    title: string,
    category: DailyTask['category'],
    minutes: number
  ) => {
    const roleId = state.profile.careerGoal;
    const newTask: DailyTask = {
      id: `custom-task-${Date.now()}`,
      roleId,
      title,
      category,
      minutes,
      completed: false,
    };
    setState((prev) => ({
      ...prev,
      dailyTasks: {
        ...prev.dailyTasks,
        [roleId]: [newTask, ...(prev.dailyTasks[roleId] || [])],
      },
    }));
    showNotice('Daily task added.');
  };

  const handleDeleteTask = (taskId: string) => {
    const roleId = state.profile.careerGoal;
    setState((prev) => ({
      ...prev,
      dailyTasks: {
        ...prev.dailyTasks,
        [roleId]: (prev.dailyTasks[roleId] || []).filter((t) => t.id !== taskId),
      },
    }));
  };

  const handleRegenerateTasks = () => {
    const roleId = state.profile.careerGoal;
    setState((prev) => ({
      ...prev,
      dailyTasks: {
        ...prev.dailyTasks,
        [roleId]: getDefaultTasksForRole(roleId),
      },
    }));
    showNotice('Daily tasks refreshed for your career goal.');
  };

  const handleUpdateAchievementCounter = (
    field: 'completedCourses' | 'completedProjects',
    delta: number
  ) => {
    setState((prev) => ({
      ...prev,
      achievements: {
        ...prev.achievements,
        [field]: Math.max(0, prev.achievements[field] + delta),
      },
    }));
  };

  const handleCheckInStreak = () => {
    const today = getTodayDateString();
    setState((prev) => ({
      ...prev,
      achievements: {
        ...prev.achievements,
        streakDays: prev.achievements.streakDays + 1,
        lastActivityDate: today,
      },
    }));
    showNotice('Daily study check-in recorded!');
  };

  const handleResetAll = () => {
    const fresh = resetCareerOSState();
    setState(fresh);
    showNotice('All saved CareerOS data has been reset.');
  };

  const metrics = computeDerivedMetrics(state);

  if (currentPage === 'landing') {
    return (
      <LandingPage
        studentName={state.profile.name}
        hasAssessment={Boolean(state.assessment.completedAt)}
        onNavigate={navigateTo}
        onSelectGoalAndExplore={handleSelectGoalAndExplore}
      />
    );
  }

  return (
    <AppShell
      currentPage={currentPage}
      studentName={state.profile.name}
      careerGoal={state.profile.careerGoal}
      onNavigate={navigateTo}
      onResetAll={handleResetAll}
    >
      {bannerNotice && (
        <div
          role="status"
          className="mb-5 bg-indigo-600 text-white text-xs sm:text-sm font-medium px-4 py-2.5 rounded-xl shadow-xs"
        >
          {bannerNotice}
        </div>
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
        >
          {currentPage === 'dashboard' && (
            <DashboardPage
              state={state}
              onNavigate={navigateTo}
              onChangeGoal={handleChangeGoal}
              onToggleTask={handleToggleTask}
            />
          )}

          {currentPage === 'profile' && (
            <ProfilePage profile={state.profile} onSaveProfile={handleSaveProfile} />
          )}

          {currentPage === 'assessment' && (
            <AssessmentPage
              initialAnswers={state.assessment}
              profileSkills={state.profile.skills}
              existingRecommendations={state.recommendations}
              onCompleteAssessment={handleCompleteAssessment}
              onSelectGoal={handleChangeGoal}
              onNavigate={navigateTo}
            />
          )}

          {currentPage === 'recommendations' && (
            <RecommendationsPage
              recommendations={state.recommendations}
              selectedGoal={state.profile.careerGoal}
              hasCompletedAssessment={Boolean(state.assessment.completedAt)}
              onSelectGoal={handleChangeGoal}
              onNavigate={navigateTo}
            />
          )}

          {currentPage === 'skill-gap' && (
            <SkillGapPage
              state={state}
              onChangeGoal={handleChangeGoal}
              onAddLearnedSkill={handleAddLearnedSkill}
              onNavigate={navigateTo}
            />
          )}

          {currentPage === 'roadmap' && (
            <RoadmapPage
              selectedGoal={state.profile.careerGoal}
              roadmapProgress={state.roadmapProgress}
              onChangeGoal={handleChangeGoal}
              onToggleRoadmapItem={handleToggleRoadmapItem}
            />
          )}

          {currentPage === 'mentor' && (
            <MentorPage
              profile={state.profile}
              roadmapPct={metrics.roadmapPct}
              messages={state.mentorMessages}
              onAddMessages={handleAddMentorMessages}
              onClearChat={handleClearMentorChat}
            />
          )}

          {currentPage === 'resume' && (
            <ResumePage
              profile={state.profile}
              analysis={state.resumeAnalysis}
              onSaveAnalysis={handleSaveResumeAnalysis}
            />
          )}

          {currentPage === 'interview' && (
            <InterviewPage
              defaultRole={state.profile.careerGoal}
              savedAnswers={state.interviewAnswers}
              onSaveAnswer={handleSaveInterviewAnswer}
            />
          )}

          {currentPage === 'tasks' && (
            <TasksPage
              careerGoal={state.profile.careerGoal}
              tasks={state.dailyTasks[state.profile.careerGoal] || []}
              onToggleTask={handleToggleTask}
              onAddTask={handleAddTask}
              onDeleteTask={handleDeleteTask}
              onRegenerateTasks={handleRegenerateTasks}
            />
          )}

          {currentPage === 'jobs' && (
            <JobsPage
              careerGoal={state.profile.careerGoal}
              studentSkills={state.profile.skills}
            />
          )}

          {currentPage === 'achievements' && (
            <AchievementsPage
              state={state}
              onUpdateCounter={handleUpdateAchievementCounter}
              onCheckInStreak={handleCheckInStreak}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </AppShell>
  );
}
