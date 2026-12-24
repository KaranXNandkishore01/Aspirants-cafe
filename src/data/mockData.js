export const CATEGORIES = [
  {
    id: 'engineering-notes',
    name: 'Engineering Notes',
    description: 'Core engineering lecture notes, circuit diagrams, and lab manuals.',
    iconName: 'Cpu',
  },
  {
    id: 'computer-science',
    name: 'Computer Science',
    description: 'Operating systems, DBMS, computer networks, and system architecture.',
    iconName: 'Monitor',
  },
  {
    id: 'ai-ml',
    name: 'Artificial Intelligence & Machine Learning',
    description: 'Neural networks, NLP, transformers, and supervised learning guides.',
    iconName: 'Brain',
  },
  {
    id: 'data-science',
    name: 'Data Science',
    description: 'Statistical modeling, pandas workflows, visualization, and big data.',
    iconName: 'BarChart3',
  },
  {
    id: 'mathematics',
    name: 'Mathematics',
    description: 'Linear algebra, multivariable calculus, probability, and discrete math.',
    iconName: 'Sigma',
  },
  {
    id: 'programming',
    name: 'Programming',
    description: 'Data structures, algorithms, Python, Java, C++, and web engineering.',
    iconName: 'Code2',
  },
  {
    id: 'competitive-exams',
    name: 'Competitive Exams',
    description: 'GATE, GRE, UPSC, CAT, and JEE formula sheets and mock test analyses.',
    iconName: 'Award',
  },
  {
    id: 'previous-year-questions',
    name: 'Previous Year Questions',
    description: 'Solved university and national exam question banks with marking keys.',
    iconName: 'FileQuestion',
  },
  {
    id: 'assignments',
    name: 'Assignments',
    description: 'Reference problem sets, lab reports, and graded project templates.',
    iconName: 'ClipboardList',
  },
  {
    id: 'interview-preparation',
    name: 'Interview Preparation',
    description: 'System design primers, behavioural rubrics, and DSA pattern sheets.',
    iconName: 'Briefcase',
  },
  {
    id: 'placement-resources',
    name: 'Placement Resources',
    description: 'Aptitude workbooks, resume checklists, and company-specific guides.',
    iconName: 'GraduationCap',
  },
  {
    id: 'general-study-materials',
    name: 'General Study Materials',
    description: 'Research methodology, technical writing, and productivity frameworks.',
    iconName: 'BookOpen',
  },
];

export const SEMESTERS = [
  'Semester 1',
  'Semester 2',
  'Semester 3',
  'Semester 4',
  'Semester 5',
  'Semester 6',
  'Semester 7',
  'Semester 8',
  'All / Exam Prep',
];

export const FILE_TYPES = ['PDF', 'DOCX', 'PPTX', 'PPT', 'PNG', 'JPG'];

export const INITIAL_RESOURCES = [];

export const PLATFORM_BENEFITS = [
  {
    title: 'Structured Academic Taxonomy',
    description:
      'Every note, PYQ, and assignment is indexed by branch, semester, subject, and file format so you find exact exam material in seconds.',
    iconName: 'Layers',
  },
  {
    title: 'Peer-Verified Quality',
    description:
      'Materials are contributed by students, teaching assistants, and mentors with clear metadata and subject context.',
    iconName: 'ShieldCheck',
  },
  {
    title: 'Cloud-Ready Architecture',
    description:
      'Designed for seamless S3 document delivery, Cognito identity federation, and DynamoDB metadata indexing at scale.',
    iconName: 'Cloud',
  },
  {
    title: 'Distraction-Free Study Hub',
    description:
      'Clean, fast interface built for deep study sessions—switch effortlessly between grid and list views or dark and light modes.',
    iconName: 'Sparkles',
  },
];

export const DEFAULT_USER = {
  id: 'usr-local-01',
  name: 'Guest Scholar',
  email: '',
  role: 'Student',
  institution: '',
  bio: '',
  joinedDate: new Date().toISOString().split('T')[0],
  avatarInitials: 'GS',
  notificationsEnabled: true,
  publicProfile: true,
};
