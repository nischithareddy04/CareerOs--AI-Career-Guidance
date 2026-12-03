import {
  AssessmentAnswers,
  CareerRecommendation,
  CareerRoleId,
  CareerRoleInfo,
  DailyTask,
  InterviewQuestion,
  JobOpportunity,
  RoadmapItem,
  StudentProfile,
} from '../types/career';

export const ALL_SKILLS_SUGGESTIONS: string[] = [
  'HTML',
  'CSS',
  'JavaScript',
  'TypeScript',
  'React',
  'Python',
  'Java',
  'SQL',
  'Git & GitHub',
  'Data Structures',
  'Excel',
  'Power BI / Tableau',
  'Statistics',
  'Machine Learning',
  'Linux',
  'Networking',
  'Cybersecurity Basics',
  'Cloud Basics (AWS/GCP)',
  'Docker',
  'Figma',
  'Wireframing',
  'User Research',
  'REST APIs',
  'Problem Solving',
];

export const INTEREST_OPTIONS: string[] = [
  'Building Apps & Websites',
  'Working with Data & Charts',
  'Artificial Intelligence',
  'Security & Ethical Hacking',
  'Cloud & Servers',
  'Visual Design & User Experience',
  'Solving Coding Puzzles',
  'Helping Teams Collaborate',
];

export const CAREER_ROLES: CareerRoleInfo[] = [
  {
    id: 'software-developer',
    title: 'Software Developer',
    shortTitle: 'Software Dev',
    description:
      'Build desktop, web, or mobile software applications that solve real problems for users and companies.',
    requiredSkills: [
      'Java',
      'Python',
      'Data Structures',
      'Git & GitHub',
      'SQL',
      'REST APIs',
      'Problem Solving',
    ],
    dailyWork: 'Write clean code, fix bugs, test features, and work with a team to ship new updates.',
    entryRoles: 'Junior Software Engineer, Software Developer Intern, Associate Engineer',
    skillTips: {
      Java: 'Learn variables, loops, and object-oriented programming with small console programs.',
      Python: 'Practice writing clean scripts and solving 2 simple logic problems every day.',
      'Data Structures': 'Start with arrays, strings, stacks, and hash maps before moving to trees.',
      'Git & GitHub': 'Create a GitHub account and push one small project using commit and push.',
      SQL: 'Practice SELECT, WHERE, JOIN, and GROUP BY using free interactive SQL exercises.',
      'REST APIs': 'Learn how GET and POST requests work by testing a public weather or movie API.',
      'Problem Solving': 'Break every large problem into 3 small steps before writing code.',
    },
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    shortTitle: 'Data Analyst',
    description:
      'Turn messy numbers and spreadsheets into clear charts, reports, and business insights.',
    requiredSkills: [
      'Excel',
      'SQL',
      'Python',
      'Statistics',
      'Power BI / Tableau',
      'Problem Solving',
    ],
    dailyWork: 'Clean datasets, run SQL queries, build dashboards, and explain trends to teams.',
    entryRoles: 'Data Analyst Intern, Junior Business Analyst, Reporting Analyst',
    skillTips: {
      Excel: 'Master Pivot Tables, VLOOKUP/XLOOKUP, and basic charts with sample sales data.',
      SQL: 'Focus on filtering, joining tables, and summarizing totals with COUNT and SUM.',
      Python: 'Learn Pandas basics to read CSV files and clean missing values.',
      Statistics: 'Understand mean, median, percentages, and how to spot outliers.',
      'Power BI / Tableau': 'Build one 4-chart dashboard from a public dataset like movie or sports stats.',
      'Problem Solving': 'Always start with the question: "What decision will this chart help someone make?"',
    },
  },
  {
    id: 'ai-ml-engineer',
    title: 'AI/ML Engineer',
    shortTitle: 'AI/ML Engineer',
    description:
      'Create smart systems that learn from data, recognize patterns, and make helpful predictions.',
    requiredSkills: [
      'Python',
      'Statistics',
      'Machine Learning',
      'Data Structures',
      'SQL',
      'Git & GitHub',
    ],
    dailyWork: 'Prepare training data, train machine learning models, check accuracy, and improve results.',
    entryRoles: 'ML Intern, Junior AI Engineer, Data Science Trainee',
    skillTips: {
      Python: 'Practice NumPy and Pandas until working with tables and arrays feels comfortable.',
      Statistics: 'Review probability, linear regression, and correlation with real examples.',
      'Machine Learning': 'Start with scikit-learn to build a simple house-price or spam classifier.',
      'Data Structures': 'Understand lists, dictionaries, and time complexity for faster data handling.',
      SQL: 'Learn how to pull clean training tables directly from a database.',
      'Git & GitHub': 'Document your experiments clearly in a GitHub README with accuracy numbers.',
    },
  },
  {
    id: 'web-developer',
    title: 'Web Developer',
    shortTitle: 'Web Dev',
    description:
      'Design and build fast, responsive websites and interactive web apps that run in every browser.',
    requiredSkills: [
      'HTML',
      'CSS',
      'JavaScript',
      'React',
      'TypeScript',
      'Git & GitHub',
      'REST APIs',
    ],
    dailyWork: 'Build page layouts, connect buttons and forms, test mobile screens, and fetch live data.',
    entryRoles: 'Frontend Intern, Junior Web Developer, React Developer Trainee',
    skillTips: {
      HTML: 'Use clean semantic tags like header, main, section, and form labels for accessibility.',
      CSS: 'Practice Flexbox and CSS Grid by rebuilding 2 simple landing page sections.',
      JavaScript: 'Learn array methods (map, filter), DOM events, and fetch calls.',
      React: 'Build a to-do app and a weather app using components, props, and useState.',
      TypeScript: 'Start by typing your component props and data objects to catch mistakes early.',
      'Git & GitHub': 'Deploy a live website for free using GitHub Pages, Netlify, or Vercel.',
      'REST APIs': 'Practice loading JSON data into cards with loading and error states.',
    },
  },
  {
    id: 'cybersecurity-analyst',
    title: 'Cybersecurity Analyst',
    shortTitle: 'Cybersecurity',
    description:
      'Protect websites, networks, and user data from hackers, leaks, and security threats.',
    requiredSkills: [
      'Networking',
      'Linux',
      'Cybersecurity Basics',
      'Python',
      'Problem Solving',
      'Cloud Basics (AWS/GCP)',
    ],
    dailyWork: 'Monitor system alerts, check network logs, test for weak spots, and fix security gaps.',
    entryRoles: 'SOC Analyst Intern, Junior Security Analyst, IT Security Trainee',
    skillTips: {
      Networking: 'Learn IP addresses, DNS, HTTP/HTTPS, ports, and how packets travel.',
      Linux: 'Practice basic terminal commands like ls, grep, chmod, ps, and netstat.',
      'Cybersecurity Basics': 'Learn common threats like phishing, SQL injection, and weak passwords.',
      Python: 'Write small scripts to scan log files for suspicious login attempts.',
      'Problem Solving': 'Practice detective thinking on beginner security challenge platforms.',
      'Cloud Basics (AWS/GCP)': 'Learn how permissions and security groups protect cloud servers.',
    },
  },
  {
    id: 'cloud-engineer',
    title: 'Cloud Engineer',
    shortTitle: 'Cloud Engineer',
    description:
      'Set up and manage reliable cloud servers so apps stay fast, safe, and online for everyone.',
    requiredSkills: [
      'Cloud Basics (AWS/GCP)',
      'Linux',
      'Networking',
      'Docker',
      'Git & GitHub',
      'Python',
    ],
    dailyWork: 'Configure cloud hosting, automate deployments, watch server health, and manage backups.',
    entryRoles: 'Cloud Support Intern, Junior Cloud Engineer, DevOps Trainee',
    skillTips: {
      'Cloud Basics (AWS/GCP)': 'Understand virtual machines, cloud storage buckets, and user permissions.',
      Linux: 'Become comfortable managing files, services, and logs in Ubuntu terminal.',
      Networking: 'Review subnets, firewalls, load balancers, and domain routing.',
      Docker: 'Learn how to package a simple web app inside a container and run it locally.',
      'Git & GitHub': 'Explore basic CI/CD workflows using GitHub Actions.',
      Python: 'Use simple scripts to automate repetitive file or server checks.',
    },
  },
  {
    id: 'ui-ux-designer',
    title: 'UI/UX Designer',
    shortTitle: 'UI/UX Designer',
    description:
      'Research what users need and design clean, easy-to-use screens and app flows.',
    requiredSkills: [
      'Figma',
      'Wireframing',
      'User Research',
      'HTML',
      'CSS',
      'Problem Solving',
    ],
    dailyWork: 'Sketch screen layouts, build clickable prototypes in Figma, talk to users, and refine spacing.',
    entryRoles: 'UI/UX Design Intern, Junior Product Designer, Visual Designer',
    skillTips: {
      Figma: 'Learn frames, auto-layout, components, and text styles by copying 2 clean app screens.',
      Wireframing: 'Sketch layouts on paper first to focus on user flow before picking colors.',
      'User Research': 'Interview 3 friends using an app and write down where they get confused.',
      HTML: 'Knowing basic HTML helps you design layouts that developers can build smoothly.',
      CSS: 'Learn spacing, typography hierarchy, and responsive breakpoints.',
      'Problem Solving': 'Focus on making every task take fewer clicks and clearer words.',
    },
  },
];

export const ASSESSMENT_QUESTIONS = {
  favouriteSubjects: [
    'Programming & Coding',
    'Mathematics & Statistics',
    'Web Design & Graphics',
    'Computer Networks & Systems',
    'Databases & Spreadsheets',
    'Artificial Intelligence & Logic',
  ],
  technicalInterests: [
    'Creating websites & user interfaces',
    'Building backend apps & logic',
    'Analyzing numbers & making charts',
    'Training smart AI models',
    'Finding security bugs & protecting systems',
    'Managing cloud servers & automation',
    'Designing clean app screens in Figma',
  ],
  problemSolvingStyles: [
    {
      id: 'logic',
      label: 'Writing step-by-step code to make apps work',
    },
    {
      id: 'data',
      label: 'Finding hidden patterns in numbers and charts',
    },
    {
      id: 'visual',
      label: 'Making confusing screens simple and pleasant to use',
    },
    {
      id: 'protect',
      label: 'Investigating risks and keeping systems reliable and safe',
    },
  ],
  workStyles: [
    {
      id: 'builder',
      label: 'Building visible features people click and see right away',
    },
    {
      id: 'analyst',
      label: 'Researching, testing hypotheses, and presenting insights',
    },
    {
      id: 'systems',
      label: 'Working behind the scenes on speed, servers, and security',
    },
    {
      id: 'creative',
      label: 'Sketching ideas, talking to users, and refining details',
    },
  ],
  careerGoals: [
    {
      id: 'product-eng',
      label: 'Build software products used by thousands of people',
    },
    {
      id: 'data-ai',
      label: 'Work with data, analytics, or AI to guide decisions',
    },
    {
      id: 'infra-sec',
      label: 'Keep cloud systems and networks secure and always online',
    },
    {
      id: 'design-web',
      label: 'Craft beautiful, user-friendly websites and interfaces',
    },
  ],
};

export function getRoleById(roleId: CareerRoleId): CareerRoleInfo {
  return CAREER_ROLES.find((r) => r.id === roleId) ?? CAREER_ROLES[0];
}

export function calculateRecommendations(
  answers: AssessmentAnswers,
  profileSkills: string[]
): CareerRecommendation[] {
  const combinedSkills = Array.from(
    new Set([...profileSkills, ...answers.currentSkills].map((s) => s.trim()).filter(Boolean))
  );

  const scores: Record<CareerRoleId, number> = {
    'software-developer': 45,
    'data-analyst': 45,
    'ai-ml-engineer': 45,
    'web-developer': 45,
    'cybersecurity-analyst': 45,
    'cloud-engineer': 45,
    'ui-ux-designer': 45,
  };

  // Favourite subjects weighting
  if (answers.favouriteSubjects.includes('Programming & Coding')) {
    scores['software-developer'] += 16;
    scores['web-developer'] += 12;
  }
  if (answers.favouriteSubjects.includes('Mathematics & Statistics')) {
    scores['data-analyst'] += 16;
    scores['ai-ml-engineer'] += 16;
  }
  if (answers.favouriteSubjects.includes('Web Design & Graphics')) {
    scores['web-developer'] += 14;
    scores['ui-ux-designer'] += 18;
  }
  if (answers.favouriteSubjects.includes('Computer Networks & Systems')) {
    scores['cybersecurity-analyst'] += 16;
    scores['cloud-engineer'] += 16;
  }
  if (answers.favouriteSubjects.includes('Databases & Spreadsheets')) {
    scores['data-analyst'] += 15;
    scores['software-developer'] += 8;
  }
  if (answers.favouriteSubjects.includes('Artificial Intelligence & Logic')) {
    scores['ai-ml-engineer'] += 18;
    scores['software-developer'] += 10;
  }

  // Technical interests weighting
  if (answers.technicalInterests.includes('Creating websites & user interfaces')) {
    scores['web-developer'] += 20;
    scores['ui-ux-designer'] += 10;
  }
  if (answers.technicalInterests.includes('Building backend apps & logic')) {
    scores['software-developer'] += 20;
    scores['cloud-engineer'] += 8;
  }
  if (answers.technicalInterests.includes('Analyzing numbers & making charts')) {
    scores['data-analyst'] += 22;
  }
  if (answers.technicalInterests.includes('Training smart AI models')) {
    scores['ai-ml-engineer'] += 22;
  }
  if (answers.technicalInterests.includes('Finding security bugs & protecting systems')) {
    scores['cybersecurity-analyst'] += 22;
  }
  if (answers.technicalInterests.includes('Managing cloud servers & automation')) {
    scores['cloud-engineer'] += 22;
  }
  if (answers.technicalInterests.includes('Designing clean app screens in Figma')) {
    scores['ui-ux-designer'] += 22;
  }

  // Problem solving style
  if (answers.problemSolvingStyle === 'logic') {
    scores['software-developer'] += 12;
    scores['web-developer'] += 10;
  } else if (answers.problemSolvingStyle === 'data') {
    scores['data-analyst'] += 12;
    scores['ai-ml-engineer'] += 12;
  } else if (answers.problemSolvingStyle === 'visual') {
    scores['ui-ux-designer'] += 14;
    scores['web-developer'] += 10;
  } else if (answers.problemSolvingStyle === 'protect') {
    scores['cybersecurity-analyst'] += 14;
    scores['cloud-engineer'] += 12;
  }

  // Work style
  if (answers.workStyle === 'builder') {
    scores['web-developer'] += 10;
    scores['software-developer'] += 10;
  } else if (answers.workStyle === 'analyst') {
    scores['data-analyst'] += 12;
    scores['ai-ml-engineer'] += 10;
  } else if (answers.workStyle === 'systems') {
    scores['cloud-engineer'] += 12;
    scores['cybersecurity-analyst'] += 12;
  } else if (answers.workStyle === 'creative') {
    scores['ui-ux-designer'] += 14;
  }

  // Career goal preference
  if (answers.careerGoalPreference === 'product-eng') {
    scores['software-developer'] += 12;
    scores['web-developer'] += 10;
  } else if (answers.careerGoalPreference === 'data-ai') {
    scores['data-analyst'] += 10;
    scores['ai-ml-engineer'] += 12;
  } else if (answers.careerGoalPreference === 'infra-sec') {
    scores['cybersecurity-analyst'] += 12;
    scores['cloud-engineer'] += 12;
  } else if (answers.careerGoalPreference === 'design-web') {
    scores['ui-ux-designer'] += 12;
    scores['web-developer'] += 12;
  }

  const recommendations: CareerRecommendation[] = CAREER_ROLES.map((role) => {
    const matchedSkills = role.requiredSkills.filter((req) =>
      combinedSkills.some((s) => s.toLowerCase() === req.toLowerCase())
    );
    const missingSkills = role.requiredSkills.filter(
      (req) => !combinedSkills.some((s) => s.toLowerCase() === req.toLowerCase())
    );

    const skillBonus = Math.round((matchedSkills.length / role.requiredSkills.length) * 18);
    const finalScore = Math.min(98, Math.max(48, scores[role.id] + skillBonus));

    const matchedText =
      matchedSkills.length > 0
        ? `You already know ${matchedSkills.slice(0, 3).join(', ')}. `
        : 'This track gives you a clear starting path from scratch. ';

    const interestHint =
      role.id === 'web-developer' || role.id === 'ui-ux-designer'
        ? 'Your interest in visual experiences and interactive products fits well here.'
        : role.id === 'data-analyst' || role.id === 'ai-ml-engineer'
          ? 'Your curiosity about patterns, numbers, and smart decisions aligns strongly.'
          : role.id === 'cybersecurity-analyst' || role.id === 'cloud-engineer'
            ? 'Your interest in reliable systems, networks, and protection matches this role.'
            : 'Your focus on logical coding and building complete applications fits naturally.';

    return {
      roleId: role.id,
      title: role.title,
      matchScore: finalScore,
      whyItSuits: `${matchedText}${interestHint}`,
      matchedSkills,
      missingSkills,
    };
  });

  return recommendations.sort((a, b) => b.matchScore - a.matchScore);
}

export function getRoadmapForRole(roleId: CareerRoleId): Omit<RoadmapItem, 'completed'>[] {
  const map: Record<CareerRoleId, Omit<RoadmapItem, 'completed'>[]> = {
    'software-developer': [
      { id: 'sd-30-1', phase: '30', type: 'topic', title: 'Core Programming Basics', description: 'Master variables, loops, functions, and clean syntax in Python or Java.' },
      { id: 'sd-30-2', phase: '30', type: 'skill', title: 'Git & GitHub Workflow', description: 'Practice creating repositories, commits, branches, and clean README files.' },
      { id: 'sd-30-3', phase: '30', type: 'project', title: 'Build a CLI Task Manager', description: 'Create a simple command-line app that saves tasks to a local file.' },
      { id: 'sd-30-4', phase: '30', type: 'milestone', title: 'Solve 15 Beginner Coding Problems', description: 'Focus on arrays, strings, and basic loops without rushing.' },
      { id: 'sd-60-1', phase: '60', type: 'topic', title: 'Object-Oriented Programming & SQL', description: 'Learn classes, objects, and writing SQL queries with JOINs.' },
      { id: 'sd-60-2', phase: '60', type: 'skill', title: 'Data Structures Practice', description: 'Learn stacks, queues, hash maps, and recursion basics.' },
      { id: 'sd-60-3', phase: '60', type: 'project', title: 'Build a Student Expense Tracker', description: 'Create an app with search, categories, and database/JSON storage.' },
      { id: 'sd-60-4', phase: '60', type: 'milestone', title: 'Complete 25 Medium Logic Problems', description: 'Explain your solution out loud to build interview confidence.' },
      { id: 'sd-90-1', phase: '90', type: 'topic', title: 'REST APIs & Testing Basics', description: 'Understand how frontend and backend communicate with JSON and unit tests.' },
      { id: 'sd-90-2', phase: '90', type: 'skill', title: 'System & Code Review Skills', description: 'Learn clean naming, error handling, and refactoring habits.' },
      { id: 'sd-90-3', phase: '90', type: 'project', title: 'Capstone Full-Feature App', description: 'Build and deploy a complete portfolio project with documentation.' },
      { id: 'sd-90-4', phase: '90', type: 'milestone', title: 'Mock Interviews & Resume Ready', description: 'Practice 5 technical questions and apply to internships.' },
    ],
    'data-analyst': [
      { id: 'da-30-1', phase: '30', type: 'topic', title: 'Spreadsheet & Excel Mastery', description: 'Learn sorting, filtering, Pivot Tables, and XLOOKUP.' },
      { id: 'da-30-2', phase: '30', type: 'skill', title: 'Descriptive Statistics', description: 'Understand averages, medians, percentages, and variance.' },
      { id: 'da-30-3', phase: '30', type: 'project', title: 'Clean & Summarize a Sales Sheet', description: 'Fix messy data and create 3 clear summary charts in Excel.' },
      { id: 'da-30-4', phase: '30', type: 'milestone', title: 'First Clean Report Complete', description: 'Write a 5-bullet summary explaining what the numbers show.' },
      { id: 'da-60-1', phase: '60', type: 'topic', title: 'SQL Querying for Analysts', description: 'Master SELECT, WHERE, GROUP BY, HAVING, and multi-table JOINs.' },
      { id: 'da-60-2', phase: '60', type: 'skill', title: 'Python with Pandas', description: 'Load CSV files, filter rows, and calculate group metrics in Python.' },
      { id: 'da-60-3', phase: '60', type: 'project', title: 'E-Commerce SQL Analysis', description: 'Answer 10 real business questions using SQL queries.' },
      { id: 'da-60-4', phase: '60', type: 'milestone', title: 'Complete 20 SQL Practice Challenges', description: 'Build speed writing accurate aggregate queries.' },
      { id: 'da-90-1', phase: '90', type: 'topic', title: 'Dashboard Design Principles', description: 'Learn which chart fits each question and keep visuals uncluttered.' },
      { id: 'da-90-2', phase: '90', type: 'skill', title: 'Power BI or Tableau', description: 'Connect clean data tables and build interactive filters.' },
      { id: 'da-90-3', phase: '90', type: 'project', title: 'Interactive Portfolio Dashboard', description: 'Publish a full visual dashboard on GitHub or Tableau Public.' },
      { id: 'da-90-4', phase: '90', type: 'milestone', title: 'Data Storytelling Readiness', description: 'Practice explaining your dashboard insights in 2 minutes.' },
    ],
    'ai-ml-engineer': [
      { id: 'ml-30-1', phase: '30', type: 'topic', title: 'Python for Data Science', description: 'Get comfortable with Python functions, NumPy arrays, and Pandas tables.' },
      { id: 'ml-30-2', phase: '30', type: 'skill', title: 'Probability & Linear Algebra Basics', description: 'Review vectors, distributions, and correlation with visual examples.' },
      { id: 'ml-30-3', phase: '30', type: 'project', title: 'Exploratory Data Notebook', description: 'Analyze a public dataset and plot 4 clear charts showing patterns.' },
      { id: 'ml-30-4', phase: '30', type: 'milestone', title: 'Clean Data Pipeline Ready', description: 'Handle missing values and format clean feature columns.' },
      { id: 'ml-60-1', phase: '60', type: 'topic', title: 'Supervised Learning Algorithms', description: 'Learn linear regression, decision trees, and classification basics.' },
      { id: 'ml-60-2', phase: '60', type: 'skill', title: 'Scikit-Learn Modeling', description: 'Practice train/test splits, cross-validation, and accuracy metrics.' },
      { id: 'ml-60-3', phase: '60', type: 'project', title: 'Student Grade or House Price Predictor', description: 'Train, test, and compare two models on a real dataset.' },
      { id: 'ml-60-4', phase: '60', type: 'milestone', title: 'Avoid Overfitting Checklist', description: 'Understand why test accuracy matters more than training accuracy.' },
      { id: 'ml-90-1', phase: '90', type: 'topic', title: 'Neural Networks & Modern AI Basics', description: 'Understand how embeddings, prompts, and simple neural nets work.' },
      { id: 'ml-90-2', phase: '90', type: 'skill', title: 'Model Packaging & GitHub Docs', description: 'Save trained models and write clear reproducibility steps.' },
      { id: 'ml-90-3', phase: '90', type: 'project', title: 'End-to-End ML Mini App', description: 'Build a clean web demo or notebook showing real model predictions.' },
      { id: 'ml-90-4', phase: '90', type: 'milestone', title: 'AI Portfolio & Interview Prep', description: 'Explain bias-variance tradeoff and evaluation metrics clearly.' },
    ],
    'web-developer': [
      { id: 'wd-30-1', phase: '30', type: 'topic', title: 'Semantic HTML & Modern CSS', description: 'Learn accessible HTML tags, Flexbox, CSS Grid, and mobile responsiveness.' },
      { id: 'wd-30-2', phase: '30', type: 'skill', title: 'JavaScript Fundamentals', description: 'Practice DOM events, arrays, objects, and async fetch requests.' },
      { id: 'wd-30-3', phase: '30', type: 'project', title: 'Personal Portfolio Website', description: 'Build and deploy a clean 3-section responsive site.' },
      { id: 'wd-30-4', phase: '30', type: 'milestone', title: 'First Live Deployed Link', description: 'Publish your site on GitHub Pages or Netlify.' },
      { id: 'wd-60-1', phase: '60', type: 'topic', title: 'React Components & State', description: 'Master props, useState, useEffect, and conditional rendering.' },
      { id: 'wd-60-2', phase: '60', type: 'skill', title: 'Tailwind CSS & TypeScript Basics', description: 'Style faster with utility classes and add safe types to props.' },
      { id: 'wd-60-3', phase: '60', type: 'project', title: 'Interactive Job or Study Tracker', description: 'Build a React app with search, filters, and LocalStorage saving.' },
      { id: 'wd-60-4', phase: '60', type: 'milestone', title: 'Zero Console Errors Habit', description: 'Test desktop and mobile screens using browser developer tools.' },
      { id: 'wd-90-1', phase: '90', type: 'topic', title: 'REST APIs & Performance', description: 'Handle loading skeletons, empty states, and API error messages.' },
      { id: 'wd-90-2', phase: '90', type: 'skill', title: 'Accessibility & Form Validation', description: 'Ensure keyboard navigation, clear focus states, and helpful labels.' },
      { id: 'wd-90-3', phase: '90', type: 'project', title: 'Full Dashboard Web Application', description: 'Create a multi-view React app with charts and clean UI.' },
      { id: 'wd-90-4', phase: '90', type: 'milestone', title: 'Frontend Internship Ready', description: 'Complete 3 live demos and practice React interview questions.' },
    ],
    'cybersecurity-analyst': [
      { id: 'cs-30-1', phase: '30', type: 'topic', title: 'Computer Networking Foundations', description: 'Learn TCP/IP, DNS, HTTP/HTTPS, ports, and how firewalls filter traffic.' },
      { id: 'cs-30-2', phase: '30', type: 'skill', title: 'Linux Command Line Basics', description: 'Navigate directories, inspect running processes, and read system logs.' },
      { id: 'cs-30-3', phase: '30', type: 'project', title: 'Home Lab Virtual Machine Setup', description: 'Install Ubuntu Linux safely inside a virtual machine and practice commands.' },
      { id: 'cs-30-4', phase: '30', type: 'milestone', title: 'Complete 10 Beginner Network Labs', description: 'Explain how a browser connects safely to a website.' },
      { id: 'cs-60-1', phase: '60', type: 'topic', title: 'Common Threats & OWASP Top 10', description: 'Learn how phishing, XSS, SQL injection, and weak auth happen.' },
      { id: 'cs-60-2', phase: '60', type: 'skill', title: 'Log Analysis & Traffic Inspection', description: 'Read sample firewall and login logs to spot unusual patterns.' },
      { id: 'cs-60-3', phase: '60', type: 'project', title: 'Python Log Alert Script', description: 'Write a script that flags repeated failed login attempts from a log file.' },
      { id: 'cs-60-4', phase: '60', type: 'milestone', title: 'Write a Simple Incident Report', description: 'Summarize what happened, why it mattered, and how to fix it.' },
      { id: 'cs-90-1', phase: '90', type: 'topic', title: 'Cloud & Identity Security', description: 'Learn least-privilege access, MFA, and basic cloud security rules.' },
      { id: 'cs-90-2', phase: '90', type: 'skill', title: 'Vulnerability Assessment Basics', description: 'Practice checking sample apps for missing security headers.' },
      { id: 'cs-90-3', phase: '90', type: 'project', title: 'Security Checklist & Audit Guide', description: 'Publish a beginner-friendly web security review on GitHub.' },
      { id: 'cs-90-4', phase: '90', type: 'milestone', title: 'SOC Analyst Interview Prep', description: 'Practice explaining threats and response steps in plain English.' },
    ],
    'cloud-engineer': [
      { id: 'ce-30-1', phase: '30', type: 'topic', title: 'Linux & Shell Scripting', description: 'Manage files, permissions, services, and write small bash scripts.' },
      { id: 'ce-30-2', phase: '30', type: 'skill', title: 'Networking & DNS Essentials', description: 'Understand IP ranges, ports, SSL certificates, and reverse proxies.' },
      { id: 'ce-30-3', phase: '30', type: 'project', title: 'Static Site Cloud Hosting', description: 'Host a sample website with custom routing and HTTPS enabled.' },
      { id: 'ce-30-4', phase: '30', type: 'milestone', title: 'Terminal Confidence Checkpoint', description: 'Complete daily tasks comfortably using only the command line.' },
      { id: 'ce-60-1', phase: '60', type: 'topic', title: 'Core Cloud Services (AWS/GCP)', description: 'Learn compute instances, object storage, IAM roles, and billing alerts.' },
      { id: 'ce-60-2', phase: '60', type: 'skill', title: 'Docker Containers', description: 'Write a clean Dockerfile and run an app reliably across machines.' },
      { id: 'ce-60-3', phase: '60', type: 'project', title: 'Containerized Web App', description: 'Package a frontend or small API in Docker with clear setup docs.' },
      { id: 'ce-60-4', phase: '60', type: 'milestone', title: 'IAM Least-Privilege Practice', description: 'Explain how permissions protect cloud accounts.' },
      { id: 'ce-90-1', phase: '90', type: 'topic', title: 'CI/CD Automation Basics', description: 'Set up GitHub Actions to run tests and builds automatically.' },
      { id: 'ce-90-2', phase: '90', type: 'skill', title: 'Monitoring & Cost Control', description: 'Learn uptime checks, logs, and setting free-tier budget alerts.' },
      { id: 'ce-90-3', phase: '90', type: 'project', title: 'Automated Deployment Pipeline', description: 'Push code to GitHub and watch it build and deploy automatically.' },
      { id: 'ce-90-4', phase: '90', type: 'milestone', title: 'Cloud Engineer Interview Prep', description: 'Walk through your architecture diagram step by step.' },
    ],
    'ui-ux-designer': [
      { id: 'ux-30-1', phase: '30', type: 'topic', title: 'Visual Hierarchy & Typography', description: 'Learn spacing, alignment, readable font sizes, and color contrast.' },
      { id: 'ux-30-2', phase: '30', type: 'skill', title: 'Figma Core Tools', description: 'Master frames, grids, auto-layout, and reusable button components.' },
      { id: 'ux-30-3', phase: '30', type: 'project', title: 'Redesign 2 Everyday App Screens', description: 'Pick a cluttered screen and make it cleaner and easier to scan.' },
      { id: 'ux-30-4', phase: '30', type: 'milestone', title: 'Accessibility Contrast Check', description: 'Verify every text color meets readable contrast standards.' },
      { id: 'ux-60-1', phase: '60', type: 'topic', title: 'User Research & Wireframing', description: 'Sketch low-fidelity flows and test them with 3 classmates.' },
      { id: 'ux-60-2', phase: '60', type: 'skill', title: 'Interactive Prototyping', description: 'Connect screens in Figma so users can click through a full task.' },
      { id: 'ux-60-3', phase: '60', type: 'project', title: 'Mobile Study Planner Concept', description: 'Design onboarding, dashboard, and task screens from scratch.' },
      { id: 'ux-60-4', phase: '60', type: 'milestone', title: 'Collect & Apply User Feedback', description: 'Write down 3 improvements discovered during user testing.' },
      { id: 'ux-90-1', phase: '90', type: 'topic', title: 'Design Systems & Developer Handoff', description: 'Organize color tokens, spacing rules, and basic HTML/CSS structure.' },
      { id: 'ux-90-2', phase: '90', type: 'skill', title: 'Case Study Storytelling', description: 'Show the problem, sketches, iterations, and final clean screens.' },
      { id: 'ux-90-3', phase: '90', type: 'project', title: '2 Polished UX Case Studies', description: 'Publish clear case studies in a clean web portfolio or PDF.' },
      { id: 'ux-90-4', phase: '90', type: 'milestone', title: 'Design Critique Readiness', description: 'Practice explaining why you made each layout choice.' },
    ],
  };

  return map[roleId];
}

export function getDefaultTasksForRole(roleId: CareerRoleId): DailyTask[] {
  const templates: Record<CareerRoleId, Array<Omit<DailyTask, 'id' | 'roleId' | 'completed'>>> = {
    'software-developer': [
      { title: 'Solve 2 array or string coding problems', category: 'Practice', minutes: 30 },
      { title: 'Read 1 short guide on clean Git commits', category: 'Learn', minutes: 15 },
      { title: 'Add one new feature to your mini project', category: 'Build', minutes: 40 },
      { title: 'Update 1 skill bullet on your resume', category: 'Career', minutes: 15 },
    ],
    'data-analyst': [
      { title: 'Practice 5 SQL SELECT and JOIN queries', category: 'Practice', minutes: 25 },
      { title: 'Review Pivot Table shortcuts in Excel', category: 'Learn', minutes: 20 },
      { title: 'Clean 1 small CSV table and plot a chart', category: 'Build', minutes: 35 },
      { title: 'Write 3 insight sentences from a sample chart', category: 'Career', minutes: 15 },
    ],
    'ai-ml-engineer': [
      { title: 'Practice NumPy and Pandas filtering for 20 mins', category: 'Practice', minutes: 20 },
      { title: 'Review how train/test data split works', category: 'Learn', minutes: 20 },
      { title: 'Run a simple classifier on a sample dataset', category: 'Build', minutes: 40 },
      { title: 'Document your experiment accuracy in GitHub', category: 'Career', minutes: 15 },
    ],
    'web-developer': [
      { title: 'Build a responsive card layout with Flexbox', category: 'Practice', minutes: 25 },
      { title: 'Review React useState and event handlers', category: 'Learn', minutes: 20 },
      { title: 'Add form validation to a practice web page', category: 'Build', minutes: 35 },
      { title: 'Push today’s code changes to GitHub', category: 'Career', minutes: 10 },
    ],
    'cybersecurity-analyst': [
      { title: 'Practice 10 Linux terminal inspection commands', category: 'Practice', minutes: 20 },
      { title: 'Read 1 beginner case study on phishing defense', category: 'Learn', minutes: 20 },
      { title: 'Write a small script to check sample login logs', category: 'Build', minutes: 35 },
      { title: 'Review 2 common security interview questions', category: 'Career', minutes: 15 },
    ],
    'cloud-engineer': [
      { title: 'Practice Linux file permissions and curl checks', category: 'Practice', minutes: 20 },
      { title: 'Review how DNS and HTTPS certificates work', category: 'Learn', minutes: 20 },
      { title: 'Write a simple Dockerfile for a sample app', category: 'Build', minutes: 35 },
      { title: 'Sketch a clean cloud diagram for your project', category: 'Career', minutes: 15 },
    ],
    'ui-ux-designer': [
      { title: 'Recreate 1 clean dashboard card in Figma', category: 'Practice', minutes: 25 },
      { title: 'Check text contrast rules on 2 sample screens', category: 'Learn', minutes: 15 },
      { title: 'Sketch a 3-screen mobile flow on paper', category: 'Build', minutes: 30 },
      { title: 'Write a 4-line problem summary for a case study', category: 'Career', minutes: 20 },
    ],
  };

  return templates[roleId].map((item, idx) => ({
    ...item,
    id: `${roleId}-task-${idx + 1}`,
    roleId,
    completed: false,
  }));
}

export const INTERVIEW_QUESTIONS: InterviewQuestion[] = [
  // Software Developer
  {
    id: 'iq-sd-1',
    roleId: 'software-developer',
    question: 'What is the difference between an array and a linked list, and when would you pick an array?',
    difficulty: 'Easy',
    sampleAnswer:
      'An array stores items side by side in memory, so reading any item by index is instant. A linked list stores items separately with pointers, which makes inserting in the middle easier. I pick arrays when I need fast lookups by position.',
    tip: 'Keep your answer simple and compare lookup speed vs. inserting items.',
  },
  {
    id: 'iq-sd-2',
    roleId: 'software-developer',
    question: 'Tell me about a bug you fixed in a student project and how you found it.',
    difficulty: 'Easy',
    sampleAnswer:
      'In my task tracker app, saved items disappeared after refresh. I checked browser storage in DevTools and saw my JSON parse key name had a typo. Fixing the key and adding a fallback solved it.',
    tip: 'Mention the symptom, how you checked it, and the exact fix.',
  },
  {
    id: 'iq-sd-3',
    roleId: 'software-developer',
    question: 'Why do developers use Git branches instead of editing the main branch directly?',
    difficulty: 'Medium',
    sampleAnswer:
      'Branches let each developer build or test a new feature safely without breaking working code on main. Once tested, the branch can be reviewed and merged cleanly.',
    tip: 'Highlight safety, teamwork, and easier code review.',
  },

  // Data Analyst
  {
    id: 'iq-da-1',
    roleId: 'data-analyst',
    question: 'How do you handle missing or duplicate rows when cleaning a new dataset?',
    difficulty: 'Easy',
    sampleAnswer:
      'First I check how many rows are missing or duplicated. Exact duplicates can be removed safely. For missing values, I decide whether to drop them or fill them with a median or clear label depending on the question.',
    tip: 'Show that you inspect the data before deleting anything.',
  },
  {
    id: 'iq-da-2',
    roleId: 'data-analyst',
    question: 'What is the difference between WHERE and HAVING in SQL?',
    difficulty: 'Medium',
    sampleAnswer:
      'WHERE filters individual rows before grouping happens. HAVING filters grouped summary results after GROUP BY has been calculated.',
    tip: 'Give a short example like filtering orders by date (WHERE) vs. total spend (HAVING).',
  },
  {
    id: 'iq-da-3',
    roleId: 'data-analyst',
    question: 'How would you explain a chart to a manager who does not work with data?',
    difficulty: 'Easy',
    sampleAnswer:
      'I start with the main takeaway in one plain sentence, point to the biggest trend on the chart, and end with one clear next step the team can take.',
    tip: 'Focus on plain business outcomes, not formulas.',
  },

  // AI/ML Engineer
  {
    id: 'iq-ml-1',
    roleId: 'ai-ml-engineer',
    question: 'Why do we split data into training and testing sets?',
    difficulty: 'Easy',
    sampleAnswer:
      'We train the model on the training set and check its score on unseen test data. This tells us whether the model actually learned general patterns or just memorized the training examples.',
    tip: 'Mention "memorizing vs. generalizing" in simple words.',
  },
  {
    id: 'iq-ml-2',
    roleId: 'ai-ml-engineer',
    question: 'What is overfitting, and how can you reduce it?',
    difficulty: 'Medium',
    sampleAnswer:
      'Overfitting happens when a model scores very high on training data but poorly on new data. We can reduce it by using more training examples, removing noisy features, or keeping the model simpler.',
    tip: 'Name at least two practical ways to fix overfitting.',
  },
  {
    id: 'iq-ml-3',
    roleId: 'ai-ml-engineer',
    question: 'Why is clean data often more important than picking a complex algorithm?',
    difficulty: 'Easy',
    sampleAnswer:
      'If labels are wrong or values are messy, even an advanced model learns the wrong patterns. Clean, accurate data helps simple models perform reliably.',
    tip: 'Use the "garbage in, garbage out" idea professionally.',
  },

  // Web Developer
  {
    id: 'iq-wd-1',
    roleId: 'web-developer',
    question: 'What is the difference between Flexbox and CSS Grid?',
    difficulty: 'Easy',
    sampleAnswer:
      'Flexbox arranges items in one direction at a time, either a row or a column, which is great for navbars and buttons. CSS Grid works in rows and columns together, which is ideal for full page layouts and card grids.',
    tip: 'Remember: 1D layout = Flexbox, 2D layout = Grid.',
  },
  {
    id: 'iq-wd-2',
    roleId: 'web-developer',
    question: 'In React, when should you use state vs. props?',
    difficulty: 'Easy',
    sampleAnswer:
      'Props pass data down from a parent component and should not be changed by the child. State holds data that changes inside a component over time, like form inputs or toggle buttons.',
    tip: 'Give a quick real example like a button click counter or search box.',
  },
  {
    id: 'iq-wd-3',
    roleId: 'web-developer',
    question: 'How do you make sure a website works well on both mobile phones and laptops?',
    difficulty: 'Medium',
    sampleAnswer:
      'I use responsive layouts with flexible widths, Tailwind breakpoints, readable font sizes, and large tap targets. Then I test narrow screen sizes in browser developer tools.',
    tip: 'Mention testing in DevTools and checking button sizes.',
  },

  // Cybersecurity Analyst
  {
    id: 'iq-cs-1',
    roleId: 'cybersecurity-analyst',
    question: 'What is phishing, and how can students and employees spot it?',
    difficulty: 'Easy',
    sampleAnswer:
      'Phishing is a fake email or message that tries to trick someone into sharing passwords or clicking unsafe links. You can spot it by checking the sender domain carefully, avoiding urgent panic links, and verifying on the official site.',
    tip: 'Mention checking the real sender address and never clicking rushed links.',
  },
  {
    id: 'iq-cs-2',
    roleId: 'cybersecurity-analyst',
    question: 'Why is HTTPS safer than HTTP?',
    difficulty: 'Easy',
    sampleAnswer:
      'HTTP sends data in plain text, so anyone on the same network could read it. HTTPS encrypts the connection so passwords and personal details stay private between the browser and the server.',
    tip: 'Keep the explanation centered on encryption in transit.',
  },
  {
    id: 'iq-cs-3',
    roleId: 'cybersecurity-analyst',
    question: 'What does the Principle of Least Privilege mean?',
    difficulty: 'Medium',
    sampleAnswer:
      'It means giving each user or app only the minimum permissions needed to do its job. That way, if an account is compromised, the damage stays limited.',
    tip: 'Give a simple example like a student intern account not having full admin delete access.',
  },

  // Cloud Engineer
  {
    id: 'iq-ce-1',
    roleId: 'cloud-engineer',
    question: 'What is the main benefit of using Docker containers?',
    difficulty: 'Easy',
    sampleAnswer:
      'Docker packages an app together with all its tools and settings into one portable container. This ensures the app runs the exact same way on my laptop and on a cloud server.',
    tip: 'Highlight solving "it works on my machine" problems.',
  },
  {
    id: 'iq-ce-2',
    roleId: 'cloud-engineer',
    question: 'How is cloud object storage different from a regular virtual server disk?',
    difficulty: 'Medium',
    sampleAnswer:
      'Object storage like S3 or Cloud Storage is built for storing files, backups, and images at low cost over the web. A server disk attaches directly to a virtual machine for running programs.',
    tip: 'Compare storing files/images vs. running an operating system.',
  },
  {
    id: 'iq-ce-3',
    roleId: 'cloud-engineer',
    question: 'Why do cloud teams automate deployments using CI/CD?',
    difficulty: 'Easy',
    sampleAnswer:
      'Automated pipelines run tests and deploy updates consistently every time code is pushed. This saves manual work and reduces human mistakes during releases.',
    tip: 'Focus on speed, consistency, and fewer manual errors.',
  },

  // UI/UX Designer
  {
    id: 'iq-ux-1',
    roleId: 'ui-ux-designer',
    question: 'What is the difference between UI design and UX design?',
    difficulty: 'Easy',
    sampleAnswer:
      'UX design focuses on the overall journey—how easy and clear it is for a user to finish a goal. UI design focuses on the visual look of buttons, typography, spacing, and colors on each screen.',
    tip: 'Sum it up clearly: UX = flow and usability, UI = visual interface.',
  },
  {
    id: 'iq-ux-2',
    roleId: 'ui-ux-designer',
    question: 'Why do designers create wireframes before picking colors and fonts?',
    difficulty: 'Easy',
    sampleAnswer:
      'Wireframes let us test layout structure and user steps quickly without getting distracted by colors. If the flow is confusing in black and white, pretty colors will not fix it.',
    tip: 'Emphasize fixing structure and clarity first.',
  },
  {
    id: 'iq-ux-3',
    roleId: 'ui-ux-designer',
    question: 'How do you make sure a form is easy for first-time users?',
    difficulty: 'Medium',
    sampleAnswer:
      'I use clear labels above inputs, group related fields, show plain error messages right next to the problem field, and keep only essential questions.',
    tip: 'Mention clear labels, fewer fields, and helpful error hints.',
  },
];

export const SAMPLE_OPPORTUNITIES: JobOpportunity[] = [
  {
    id: 'job-1',
    role: 'Software Developer Intern (Sample Example)',
    roleId: 'software-developer',
    company: 'Sample Tech Co.',
    type: 'Internship',
    requiredSkills: ['Java', 'Python', 'Git & GitHub', 'SQL'],
    eligibility: '2nd–4th Year CS/IT or equivalent learners',
    location: 'Bengaluru / Remote',
    linkedinUrl: 'https://www.linkedin.com/jobs/search/?keywords=Software%20Developer%20Intern',
    indeedUrl: 'https://www.indeed.com/jobs?q=Software+Developer+Intern',
    internshalaUrl: 'https://internshala.com/internships/software-development-internship/',
  },
  {
    id: 'job-2',
    role: 'Junior Data Analyst (Sample Example)',
    roleId: 'data-analyst',
    company: 'Sample Analytics Group',
    type: 'Entry-Level Job',
    requiredSkills: ['Excel', 'SQL', 'Power BI / Tableau', 'Statistics'],
    eligibility: 'Final Year Students & Fresh Graduates',
    location: 'Hyderabad / Hybrid',
    linkedinUrl: 'https://www.linkedin.com/jobs/search/?keywords=Junior%20Data%20Analyst',
    indeedUrl: 'https://www.indeed.com/jobs?q=Junior+Data+Analyst',
    internshalaUrl: 'https://internshala.com/internships/data-analytics-internship/',
  },
  {
    id: 'job-3',
    role: 'AI / Machine Learning Intern (Sample Example)',
    roleId: 'ai-ml-engineer',
    company: 'Sample AI Labs',
    type: 'Internship',
    requiredSkills: ['Python', 'Statistics', 'Machine Learning', 'Git & GitHub'],
    eligibility: '3rd–4th Year Engineering / Science Students',
    location: 'Remote / Pune',
    linkedinUrl: 'https://www.linkedin.com/jobs/search/?keywords=Machine%20Learning%20Intern',
    indeedUrl: 'https://www.indeed.com/jobs?q=Machine+Learning+Intern',
    internshalaUrl: 'https://internshala.com/internships/machine-learning-internship/',
  },
  {
    id: 'job-4',
    role: 'Frontend Web Developer Intern (Sample Example)',
    roleId: 'web-developer',
    company: 'Sample Digital Studio',
    type: 'Internship',
    requiredSkills: ['HTML', 'CSS', 'JavaScript', 'React'],
    eligibility: 'Any College Year with 2+ Web Projects',
    location: 'Remote / Mumbai',
    linkedinUrl: 'https://www.linkedin.com/jobs/search/?keywords=Frontend%20Developer%20Intern',
    indeedUrl: 'https://www.indeed.com/jobs?q=Frontend+Developer+Intern',
    internshalaUrl: 'https://internshala.com/internships/web-development-internship/',
  },
  {
    id: 'job-5',
    role: 'Cybersecurity Analyst Trainee (Sample Example)',
    roleId: 'cybersecurity-analyst',
    company: 'Sample Cyber Defense',
    type: 'Entry-Level Job',
    requiredSkills: ['Networking', 'Linux', 'Cybersecurity Basics', 'Python'],
    eligibility: 'Fresh Graduates & Final Year Students',
    location: 'Chennai / Hybrid',
    linkedinUrl: 'https://www.linkedin.com/jobs/search/?keywords=Cybersecurity%20Analyst%20Intern',
    indeedUrl: 'https://www.indeed.com/jobs?q=Junior+Cybersecurity+Analyst',
    internshalaUrl: 'https://internshala.com/internships/cyber-security-internship/',
  },
  {
    id: 'job-6',
    role: 'Cloud Support & DevOps Intern (Sample Example)',
    roleId: 'cloud-engineer',
    company: 'Sample Cloud Systems',
    type: 'Internship',
    requiredSkills: ['Linux', 'Cloud Basics (AWS/GCP)', 'Docker', 'Networking'],
    eligibility: '3rd–4th Year Students with Linux Basics',
    location: 'Bengaluru / Remote',
    linkedinUrl: 'https://www.linkedin.com/jobs/search/?keywords=Cloud%20Engineer%20Intern',
    indeedUrl: 'https://www.indeed.com/jobs?q=Cloud+Support+Intern',
    internshalaUrl: 'https://internshala.com/internships/cloud-computing-internship/',
  },
  {
    id: 'job-7',
    role: 'UI/UX Design Intern (Sample Example)',
    roleId: 'ui-ux-designer',
    company: 'Sample Product Craft',
    type: 'Internship',
    requiredSkills: ['Figma', 'Wireframing', 'User Research', 'HTML'],
    eligibility: 'Students with 1–2 Figma Case Studies',
    location: 'Remote / Delhi NCR',
    linkedinUrl: 'https://www.linkedin.com/jobs/search/?keywords=UI%20UX%20Design%20Intern',
    indeedUrl: 'https://www.indeed.com/jobs?q=UI+UX+Design+Intern',
    internshalaUrl: 'https://internshala.com/internships/ui-ux-design-internship/',
  },
];

export function generateDemoMentorResponse(
  question: string,
  profile: StudentProfile,
  roadmapCompletionPct: number
): string {
  const q = question.toLowerCase();
  const role = getRoleById(profile.careerGoal);
  const missing = role.requiredSkills.filter(
    (req) => !profile.skills.some((s) => s.toLowerCase() === req.toLowerCase())
  );
  const firstName = profile.name.trim() ? profile.name.trim().split(' ')[0] : 'there';

  if (q.includes('skill') || q.includes('learn next') || q.includes('missing')) {
    if (missing.length === 0) {
      return `Great news, ${firstName}! You already have all the core skills listed for ${role.title}. Next, focus on building 1–2 real projects and practicing mock interviews so you can show proof of your skills.`;
    }
    const nextSkill = missing[0];
    const tip = role.skillTips[nextSkill] || 'Practice with small daily exercises and build a mini project.';
    return `For your ${role.title} goal, you currently match ${role.requiredSkills.length - missing.length} of ${role.requiredSkills.length} key skills. Focus next on "${nextSkill}". Quick tip: ${tip}`;
  }

  if (q.includes('internship') || q.includes('job') || q.includes('apply') || q.includes('placement')) {
    return `To get ready for ${role.title} internships (${role.entryRoles}), aim for 2 clean projects on GitHub, a 1-page resume, and steady daily practice. You are at ${roadmapCompletionPct}% on your roadmap. Check the Jobs & Internships page to search live openings on LinkedIn, Indeed, and Internshala.`;
  }

  if (q.includes('resume') || q.includes('cv')) {
    return `For a strong student ${role.title} resume: keep it 1 page, list your top skills (${role.requiredSkills.slice(0, 4).join(', ')}), and describe 2 projects using action verbs and clear outcomes. You can upload your PDF in the Resume Analyzer (Demo Mode) tab for a quick checklist.`;
  }

  if (q.includes('project') || q.includes('portfolio')) {
    return `Hiring managers love simple, working projects over unfinished big ones. For ${role.title}, check Phase 30 and Phase 60 in your Career Roadmap—building one clean project per month and explaining how it works in a README will make you stand out.`;
  }

  if (q.includes('interview') || q.includes('question')) {
    return `Interview prep works best when you practice short, clear answers out loud. Head to the Interview Prep page, select "${role.title}", and write your own answers to the 3 starter questions.`;
  }

  if (q.includes('roadmap') || q.includes('plan') || q.includes('start') || q.includes('confused')) {
    return `Let's keep it simple, ${firstName}. Your selected goal is ${role.title}, and your roadmap is ${roadmapCompletionPct}% complete. Pick just 1 topic from your First 30 Days list today and complete 1 daily task—small steps build momentum fast.`;
  }

  return `Demo Mentor Tip for ${role.title}: Focus on steady progress rather than trying to learn everything in one week. Right now, work on ${missing[0] ?? 'portfolio projects'} and check off your daily tasks. Ask me about skills, projects, resumes, internships, or interviews!`;
}

export function buildDemoResumeAnalysis(
  fileName: string,
  fileSizeKB: number,
  profile: StudentProfile
): ResumeAnalysisResult {
  const role = getRoleById(profile.careerGoal);
  const matched = role.requiredSkills.filter((req) =>
    profile.skills.some((s) => s.toLowerCase() === req.toLowerCase())
  );
  const missing = role.requiredSkills.filter(
    (req) => !profile.skills.some((s) => s.toLowerCase() === req.toLowerCase())
  );

  // Deterministic demo score based on profile completeness & skill match (clearly marked Demo Mode)
  const profileBonus =
    (profile.name.trim() ? 6 : 0) +
    (profile.college.trim() ? 6 : 0) +
    (profile.email.trim() ? 5 : 0) +
    (profile.interests.length > 0 ? 5 : 0);
  const skillScore = Math.round((matched.length / role.requiredSkills.length) * 40);
  const baseDemoScore = Math.min(92, Math.max(54, 34 + profileBonus + skillScore));

  const strengths: string[] = [
    `Uploaded PDF file (${fileName}) is ready for 1-page formatting review.`,
    matched.length > 0
      ? `Your profile includes ${matched.length} key skills needed for ${role.title}: ${matched.join(', ')}.`
      : `Clear career direction selected (${role.title}), making it easy to tailor your summary.`,
    profile.college.trim()
      ? `Education details (${profile.degree || 'Degree'} · ${profile.branch || 'Branch'}) help recruiters verify internship eligibility.`
      : 'Clean starting template—add your college and graduation year to boost recruiter clarity.',
  ];

  const suggestions: string[] = [
    'Keep your resume to 1 crisp page with clear section headings: Education, Skills, Projects, and Experience.',
    'Write project bullets using the pattern: Action + Tool Used + Clear Result (for example, "Built a React tracker app with LocalStorage saving").',
    missing.length > 0
      ? `Add beginner projects or coursework showing ${missing.slice(0, 2).join(' and ')} to match ${role.title} job listings.`
      : `Include live demo links or GitHub links next to your top 2 ${role.title} projects.`,
    'Double-check spelling, consistent dates, and remove unnecessary paragraphs.',
  ];

  return {
    fileName,
    fileSizeKB,
    uploadedAt: new Date().toLocaleString(),
    score: baseDemoScore,
    scoreExplanation: `Demo Mode Sample Score: Calculated from your current profile details and ${matched.length}/${role.requiredSkills.length} skill alignment with ${role.title}. Real PDF text parsing is not connected in this frontend-only demo.`,
    strengths,
    missingSkills: missing,
    suggestions,
    targetRoleTitle: role.title,
  };
}

interface ResumeAnalysisResult {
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
