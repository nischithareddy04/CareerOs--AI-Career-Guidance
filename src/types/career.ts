export type PageId =
  | 'landing'
  | 'dashboard'
  | 'profile'
  | 'assessment'
  | 'recommendations'
  | 'skill-gap'
  | 'roadmap'
  | 'mentor'
  | 'resume'
  | 'interview'
  | 'tasks'
  | 'jobs'
  | 'achievements';

export type CareerRoleId =
  | 'software-developer'
  | 'data-analyst'
  | 'ai-ml-engineer'
  | 'web-developer'
  | 'cybersecurity-analyst'
  | 'cloud-engineer'
  | 'ui-ux-designer';

export interface StudentProfile {
  name: string;
  email: string;
  college: string;
  degree: string;
  branch: string;
  year: string;
  interests: string[];
  skills: string[];
  careerGoal: CareerRoleId;
  bio: string;
}

export interface AssessmentAnswers {
  favouriteSubjects: string[];
  technicalInterests: string[];
  currentSkills: string[];
  problemSolvingStyle: string;
  workStyle: string;
  careerGoalPreference: string;
  completedAt: string | null;
}

export interface CareerRecommendation {
  roleId: CareerRoleId;
  title: string;
  matchScore: number;
  whyItSuits: string;
  matchedSkills: string[];
  missingSkills: string[];
}

export interface CareerRoleInfo {
  id: CareerRoleId;
  title: string;
  shortTitle: string;
  description: string;
  requiredSkills: string[];
  dailyWork: string;
  entryRoles: string;
  skillTips: Record<string, string>;
}

export type RoadmapPhase = '30' | '60' | '90';
export type RoadmapItemType = 'topic' | 'skill' | 'project' | 'milestone';

export interface RoadmapItem {
  id: string;
  phase: RoadmapPhase;
  type: RoadmapItemType;
  title: string;
  description: string;
  completed: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'mentor';
  text: string;
  timestamp: string;
}

export interface ResumeAnalysis {
  fileName: string;
  fileSizeKB: number;
  uploadedAt: string;
  score: number;
  scoreExplanation: string;
  strengths: string[];
  missingSkills: string[];
  suggestions: string[];
  targetRoleTitle: string;
}

export interface InterviewQuestion {
  id: string;
  roleId: CareerRoleId;
  question: string;
  difficulty: 'Easy' | 'Medium';
  sampleAnswer: string;
  tip: string;
}

export interface InterviewPracticeAnswer {
  questionId: string;
  answer: string;
  savedAt: string;
}

export interface DailyTask {
  id: string;
  roleId: CareerRoleId;
  title: string;
  category: 'Learn' | 'Practice' | 'Build' | 'Career';
  minutes: number;
  completed: boolean;
}

export interface JobOpportunity {
  id: string;
  role: string;
  roleId: CareerRoleId;
  company: string;
  type: 'Internship' | 'Entry-Level Job';
  requiredSkills: string[];
  eligibility: string;
  location: string;
  linkedinUrl: string;
  indeedUrl: string;
  internshalaUrl: string;
}

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
  progressText: string;
}

export interface AchievementState {
  completedCourses: number;
  completedProjects: number;
  streakDays: number;
  lastActivityDate: string;
}

export interface CareerOSState {
  profile: StudentProfile;
  assessment: AssessmentAnswers;
  recommendations: CareerRecommendation[];
  roadmapProgress: Record<CareerRoleId, string[]>;
  dailyTasks: Record<CareerRoleId, DailyTask[]>;
  mentorMessages: ChatMessage[];
  resumeAnalysis: ResumeAnalysis | null;
  interviewAnswers: Record<string, InterviewPracticeAnswer>;
  achievements: AchievementState;
  hasVisitedWorkspace: boolean;
}
