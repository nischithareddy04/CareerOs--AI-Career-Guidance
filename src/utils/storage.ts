import {
  AchievementBadge,
  CareerOSState,
  CareerRoleId,
  DailyTask,
} from '../types/career';
import {
  calculateRecommendations,
  getDefaultTasksForRole,
  getRoadmapForRole,
  getRoleById,
} from '../data/careerData';

const STORAGE_KEY = 'careeros_app_state_v1';

export function getTodayDateString(): string {
  return new Date().toISOString().slice(0, 10);
}

export function createInitialState(): CareerOSState {
  const defaultProfile = {
    name: 'Maya Patel',
    email: 'maya.patel@university.edu',
    college: 'National Institute of Technology',
    degree: 'B.Tech',
    branch: 'Computer Science',
    year: '3rd Year',
    interests: ['Building Apps & Websites', 'Solving Coding Puzzles'],
    skills: ['HTML', 'CSS', 'Python', 'Git & GitHub'],
    careerGoal: 'web-developer' as CareerRoleId,
    bio: 'Curious college student exploring full-stack web development and preparing for summer internships.',
  };

  const defaultAssessment = {
    favouriteSubjects: ['Programming & Coding', 'Web Design & Graphics'],
    technicalInterests: ['Creating websites & user interfaces'],
    currentSkills: ['HTML', 'CSS', 'Python', 'Git & GitHub'],
    problemSolvingStyle: 'logic',
    workStyle: 'builder',
    careerGoalPreference: 'design-web',
    completedAt: null,
  };

  const initialDailyTasks: Record<CareerRoleId, DailyTask[]> = {
    'software-developer': getDefaultTasksForRole('software-developer'),
    'data-analyst': getDefaultTasksForRole('data-analyst'),
    'ai-ml-engineer': getDefaultTasksForRole('ai-ml-engineer'),
    'web-developer': getDefaultTasksForRole('web-developer'),
    'cybersecurity-analyst': getDefaultTasksForRole('cybersecurity-analyst'),
    'cloud-engineer': getDefaultTasksForRole('cloud-engineer'),
    'ui-ux-designer': getDefaultTasksForRole('ui-ux-designer'),
  };

  return {
    profile: defaultProfile,
    assessment: defaultAssessment,
    recommendations: calculateRecommendations(defaultAssessment, defaultProfile.skills),
    roadmapProgress: {
      'software-developer': [],
      'data-analyst': [],
      'ai-ml-engineer': [],
      'web-developer': ['wd-30-1'],
      'cybersecurity-analyst': [],
      'cloud-engineer': [],
      'ui-ux-designer': [],
    },
    dailyTasks: initialDailyTasks,
    mentorMessages: [
      {
        id: 'welcome-msg',
        sender: 'mentor',
        text: 'Hi Maya! Welcome to CareerOS Mentor (Demo Mode). Ask me anything about your skills, projects, resume, or internships for your Web Developer goal.',
        timestamp: 'Just now',
      },
    ],
    resumeAnalysis: null,
    interviewAnswers: {},
    achievements: {
      completedCourses: 1,
      completedProjects: 1,
      streakDays: 3,
      lastActivityDate: getTodayDateString(),
    },
    hasVisitedWorkspace: false,
  };
}

export function loadCareerOSState(): CareerOSState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createInitialState();
    }
    const parsed = JSON.parse(raw) as Partial<CareerOSState>;
    const fallback = createInitialState();

    return {
      ...fallback,
      ...parsed,
      profile: {
        ...fallback.profile,
        ...(parsed.profile || {}),
      },
      assessment: {
        ...fallback.assessment,
        ...(parsed.assessment || {}),
      },
      recommendations:
        Array.isArray(parsed.recommendations) && parsed.recommendations.length > 0
          ? parsed.recommendations
          : fallback.recommendations,
      roadmapProgress: {
        ...fallback.roadmapProgress,
        ...(parsed.roadmapProgress || {}),
      },
      dailyTasks: {
        ...fallback.dailyTasks,
        ...(parsed.dailyTasks || {}),
      },
      mentorMessages:
        Array.isArray(parsed.mentorMessages) && parsed.mentorMessages.length > 0
          ? parsed.mentorMessages
          : fallback.mentorMessages,
      interviewAnswers: parsed.interviewAnswers || {},
      achievements: {
        ...fallback.achievements,
        ...(parsed.achievements || {}),
      },
    };
  } catch {
    return createInitialState();
  }
}

export function saveCareerOSState(state: CareerOSState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors cleanly
  }
}

export function resetCareerOSState(): CareerOSState {
  const fresh = createInitialState();
  fresh.profile = {
    name: '',
    email: '',
    college: '',
    degree: 'B.Tech',
    branch: '',
    year: '1st Year',
    interests: [],
    skills: [],
    careerGoal: 'software-developer',
    bio: '',
  };
  fresh.assessment = {
    favouriteSubjects: [],
    technicalInterests: [],
    currentSkills: [],
    problemSolvingStyle: '',
    workStyle: '',
    careerGoalPreference: '',
    completedAt: null,
  };
  fresh.roadmapProgress = {
    'software-developer': [],
    'data-analyst': [],
    'ai-ml-engineer': [],
    'web-developer': [],
    'cybersecurity-analyst': [],
    'cloud-engineer': [],
    'ui-ux-designer': [],
  };
  fresh.mentorMessages = [
    {
      id: 'welcome-reset',
      sender: 'mentor',
      text: 'Hello! Welcome to CareerOS Mentor (Demo Mode). Complete your profile or assessment, then ask me about skills, roadmaps, projects, or internships.',
      timestamp: 'Just now',
    },
  ];
  fresh.resumeAnalysis = null;
  fresh.interviewAnswers = {};
  fresh.achievements = {
    completedCourses: 0,
    completedProjects: 0,
    streakDays: 0,
    lastActivityDate: getTodayDateString(),
  };
  fresh.recommendations = calculateRecommendations(fresh.assessment, []);
  saveCareerOSState(fresh);
  return fresh;
}

export function computeDerivedMetrics(state: CareerOSState) {
  const role = getRoleById(state.profile.careerGoal);
  const learnedSkills = role.requiredSkills.filter((req) =>
    state.profile.skills.some((s) => s.toLowerCase() === req.toLowerCase())
  );
  const missingSkills = role.requiredSkills.filter(
    (req) => !state.profile.skills.some((s) => s.toLowerCase() === req.toLowerCase())
  );

  const roadmapItems = getRoadmapForRole(state.profile.careerGoal);
  const completedRoadmapIds = state.roadmapProgress[state.profile.careerGoal] || [];
  const completedRoadmapCount = roadmapItems.filter((item) =>
    completedRoadmapIds.includes(item.id)
  ).length;
  const roadmapPct =
    roadmapItems.length > 0
      ? Math.round((completedRoadmapCount / roadmapItems.length) * 100)
      : 0;

  const tasks = state.dailyTasks[state.profile.careerGoal] || [];
  const completedTasksCount = tasks.filter((t) => t.completed).length;
  const pendingTasksCount = tasks.length - completedTasksCount;

  const completedRoadmapMilestones = roadmapItems.filter(
    (item) => item.type === 'milestone' && completedRoadmapIds.includes(item.id)
  ).length;

  const badges: AchievementBadge[] = [
    {
      id: 'badge-profile',
      title: 'Profile Builder',
      description: 'Save your name, college, and at least 3 skills.',
      unlocked:
        Boolean(state.profile.name.trim()) &&
        Boolean(state.profile.college.trim()) &&
        state.profile.skills.length >= 3,
      progressText: `${Math.min(state.profile.skills.length, 3)}/3 skills added`,
    },
    {
      id: 'badge-assessment',
      title: 'Clarity Seeker',
      description: 'Complete the Career Assessment to find your best-fit roles.',
      unlocked: Boolean(state.assessment.completedAt),
      progressText: state.assessment.completedAt ? 'Completed' : 'Not started yet',
    },
    {
      id: 'badge-roadmap',
      title: 'Roadmap Starter',
      description: 'Complete at least 3 steps on your 30/60/90-day roadmap.',
      unlocked: completedRoadmapCount >= 3,
      progressText: `${Math.min(completedRoadmapCount, 3)}/3 steps done`,
    },
    {
      id: 'badge-tasks',
      title: 'Daily Action',
      description: 'Finish 2 or more daily learning tasks.',
      unlocked: completedTasksCount >= 2,
      progressText: `${Math.min(completedTasksCount, 2)}/2 tasks done`,
    },
    {
      id: 'badge-interview',
      title: 'Interview Ready',
      description: 'Save at least 1 practice interview answer.',
      unlocked: Object.keys(state.interviewAnswers).length >= 1,
      progressText: `${Math.min(Object.keys(state.interviewAnswers).length, 1)}/1 answered`,
    },
    {
      id: 'badge-streak',
      title: 'Steady Learner',
      description: 'Reach a 3-day learning streak.',
      unlocked: state.achievements.streakDays >= 3,
      progressText: `${Math.min(state.achievements.streakDays, 3)}/3 days`,
    },
  ];

  return {
    role,
    learnedSkills,
    missingSkills,
    totalSkillsLearned: state.profile.skills.length,
    roleSkillMatchPct: Math.round((learnedSkills.length / role.requiredSkills.length) * 100),
    roadmapPct,
    completedRoadmapCount,
    totalRoadmapCount: roadmapItems.length,
    completedRoadmapMilestones,
    completedTasksCount,
    pendingTasksCount,
    totalTasksCount: tasks.length,
    badges,
    unlockedBadgesCount: badges.filter((b) => b.unlocked).length,
  };
}
