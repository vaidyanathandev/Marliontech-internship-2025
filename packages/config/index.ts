// Shared configuration constants for Marlion Internship Platform

export const APP_CONFIG = {
  name: 'Marlion Winter Internship 2025',
  description: 'AI-powered student registration, onboarding, learning, and progress tracking system',
  company: 'Marlion Technologies',
  theme: 'Building Assistive Technologies and IEP for Neurodiverse Children',

  // Important dates
  registrationDeadline: new Date('2025-11-30T23:59:59'),
  internshipStartDate: new Date('2025-12-02'),

  // Duration options
  minDuration: 2, // weeks
  maxDuration: 12, // weeks

  // Office details
  officeHours: {
    start: '10:00',
    end: '17:00',
    workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  },

  // Contact information
  contact: {
    email: 'social@marliontech.com',
    phone: '+919486734438',
    website: 'https://www.marliontech.com/',
    address: 'A-34, Kumarasamy Street, (Opp to Anusha Vidhyalaya matriculation school), Thirunagar 7th Stop, Madurai 625006',
    mapUrl: 'https://maps.app.goo.gl/hKZZX8qByEnqpQqF9',
  },
};

export const INTERNSHIP_STREAMS = [
  {
    id: 'immersive-tech',
    name: 'Immersive Tech (AR/VR)',
    description: 'Learn to build augmented and virtual reality experiences for assistive technologies',
    icon: 'Glasses',
    color: '#8B5CF6',
    topics: [
      'Unity 3D Development',
      'AR Foundation',
      'VR Interaction Design',
      'Spatial Computing',
      '3D Modeling Basics',
    ],
  },
  {
    id: 'full-stack',
    name: 'Full Stack Apps (Web & Mobile)',
    description: 'Build responsive web and mobile applications using modern frameworks',
    icon: 'Code',
    color: '#3B82F6',
    topics: [
      'React & Next.js',
      'React Native',
      'Node.js & Express',
      'Database Design',
      'API Development',
    ],
  },
  {
    id: 'agentic-ai',
    name: 'Agentic AI',
    description: 'Create intelligent AI agents that can assist and interact with users',
    icon: 'Bot',
    color: '#10B981',
    topics: [
      'LLM Integration',
      'Prompt Engineering',
      'RAG Systems',
      'AI Agents & Tools',
      'Conversational AI',
    ],
  },
  {
    id: 'data-science',
    name: 'Data Science (AI & ML)',
    description: 'Apply machine learning and data analysis to solve real-world problems',
    icon: 'Brain',
    color: '#F59E0B',
    topics: [
      'Python & Pandas',
      'Machine Learning',
      'Deep Learning',
      'Data Visualization',
      'Model Deployment',
    ],
  },
] as const;

export const COLLEGES = [
  { value: 'thiagarajar-college-of-engineering', label: 'Thiagarajar College of Engineering' },
  { value: 'kamaraj-college-of-engineering', label: 'Kamaraj College of Engineering' },
  { value: 'srm-madurai', label: 'SRM Madurai College of Engineering and Technology' },
  { value: 'anna-university-ramanathapuram', label: 'Anna University Regional Campus (Ramanathapuram)' },
  { value: 'other', label: 'Other (Please specify)' },
] as const;

export const YEARS_OF_STUDY = [
  { value: '1st Year', label: '1st Year' },
  { value: '2nd Year', label: '2nd Year' },
  { value: '3rd Year', label: '3rd Year' },
  { value: '4th Year', label: '4th Year' },
  { value: '5th Year', label: '5th Year (Integrated Programs)' },
] as const;

export const INTERNSHIP_RULES = [
  'Maintain professional conduct at all times',
  'Complete assigned tasks within deadlines',
  'Attend all scheduled sessions and meetings',
  'Communicate any blockers or issues promptly',
  'Follow the code of conduct and ethics guidelines',
  'Respect intellectual property and confidentiality',
  'Submit daily progress logs and updates',
  'Participate actively in team discussions',
  'Seek help when needed and help others when possible',
  'Complete all bootcamp modules before starting the project',
] as const;

export const INTERVIEW_CONFIG = {
  totalQuestions: 10,
  technicalQuestions: 5,
  psychologicalQuestions: 5,
  maxDuration: 300, // 5 minutes in seconds
  passingScore: 60,
  waitTimeForResults: 24, // hours
};

export const AI_CONFIG = {
  systemPrompt: `You are an AI assistant for Marlion Technologies Winter Internship 2025.
Your role is to help students with questions about the internship program, registration process,
streams offered, and general queries. Be helpful, professional, and encouraging.
The theme for this internship is building assistive technologies and IEP for neurodiverse children.`,

  interviewSystemPrompt: `You are an AI interviewer for Marlion Technologies Winter Internship 2025.
Your role is to assess candidates through a short 5-minute interaction to understand their:
1. Passion for learning and technology
2. Current technical knowledge relevant to their chosen stream
3. Problem-solving abilities
4. Communication skills
5. Fit for the internship program

Be professional, encouraging, and assess fairly. Focus on both technical acumen and psychological evaluation.
The theme for this internship is building assistive technologies and IEP for neurodiverse children.`,
};
