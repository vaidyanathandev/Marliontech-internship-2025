// User and Authentication Types
export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  profileImage?: string;
  role: 'student' | 'admin';
  createdAt: Date;
  updatedAt: Date;
}

export interface Student extends User {
  role: 'student';
  college: College;
  collegeOther?: string;
  yearOfStudy: YearOfStudy;
  department: string;
  internshipStream: InternshipStream;
  internshipStartDate: Date;
  internshipEndDate: Date;
  specialRequests?: string;
  registrationStatus: RegistrationStatus;
  interviewStatus: InterviewStatus;
  interviewScore?: number;
  interviewSummary?: string;
  selectionStatus: SelectionStatus;
  offerLetterDownloaded: boolean;
  offerLetterDownloadedAt?: Date;
  bootcampProgress: number;
  projectProgress: number;
  overallProgress: number;
  certificateIssued: boolean;
  certificateIssuedAt?: Date;
  certificateUrl?: string;
  bannedStatus: BanStatus;
  bannedReason?: string;
  activityLogs: ActivityLog[];
}

export interface Admin extends User {
  role: 'admin';
  permissions: AdminPermission[];
}

// Enums and Union Types
export type College =
  | 'thiagarajar-college-of-engineering'
  | 'kamaraj-college-of-engineering'
  | 'srm-madurai'
  | 'anna-university-ramanathapuram'
  | 'other';

export type YearOfStudy = '1st Year' | '2nd Year' | '3rd Year' | '4th Year' | '5th Year';

export type InternshipStream =
  | 'immersive-tech'
  | 'full-stack'
  | 'agentic-ai'
  | 'data-science';

export type RegistrationStatus = 'pending' | 'completed' | 'verified';

export type InterviewStatus = 'not-started' | 'in-progress' | 'completed' | 'evaluated';

export type SelectionStatus = 'pending' | 'selected' | 'rejected' | 'waitlisted';

export type BanStatus = 'active' | 'banned' | 'appealing';

export type AdminPermission =
  | 'manage-students'
  | 'manage-courses'
  | 'manage-projects'
  | 'manage-announcements'
  | 'view-analytics'
  | 'issue-certificates'
  | 'super-admin';

// Activity and Logging
export interface ActivityLog {
  id: string;
  userId: string;
  action: string;
  details: string;
  metadata?: Record<string, unknown>;
  timestamp: Date;
}

// Interview System
export interface InterviewQuestion {
  id: string;
  question: string;
  type: 'technical' | 'psychological' | 'general';
  stream?: InternshipStream;
  expectedKeywords?: string[];
  maxScore: number;
}

export interface InterviewResponse {
  id: string;
  studentId: string;
  questionId: string;
  response: string;
  responseType: 'voice' | 'text';
  audioUrl?: string;
  score?: number;
  aiAnalysis?: string;
  timestamp: Date;
}

export interface InterviewSession {
  id: string;
  studentId: string;
  status: 'in-progress' | 'completed' | 'evaluated';
  startedAt: Date;
  completedAt?: Date;
  responses: InterviewResponse[];
  overallScore?: number;
  technicalScore?: number;
  psychologicalScore?: number;
  aiSummary?: string;
  recommendation?: 'strong-yes' | 'yes' | 'maybe' | 'no';
}

// Course and Learning System
export interface Course {
  id: string;
  title: string;
  description: string;
  stream: InternshipStream;
  thumbnailUrl?: string;
  duration: number; // in minutes
  modules: CourseModule[];
  prerequisites?: string[];
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CourseModule {
  id: string;
  courseId: string;
  title: string;
  description: string;
  videoUrl: string;
  videoDuration: number;
  aiSummary: string;
  order: number;
  quizQuestions?: QuizQuestion[];
  resources?: Resource[];
}

export interface QuizQuestion {
  id: string;
  moduleId: string;
  question: string;
  type: 'multiple-choice' | 'open-ended' | 'ai-evaluated';
  options?: string[];
  correctAnswer?: string;
  aiEvaluationCriteria?: string;
}

export interface Resource {
  id: string;
  title: string;
  type: 'pdf' | 'link' | 'github' | 'document';
  url: string;
}

export interface StudentCourseProgress {
  id: string;
  studentId: string;
  courseId: string;
  moduleProgress: ModuleProgress[];
  overallProgress: number;
  startedAt: Date;
  completedAt?: Date;
}

export interface ModuleProgress {
  moduleId: string;
  status: 'not-started' | 'in-progress' | 'completed';
  videoWatchedPercent: number;
  quizScore?: number;
  quizAttempts: number;
  aiEvaluation?: string;
  completedAt?: Date;
}

// Project System
export interface Project {
  id: string;
  title: string;
  description: string;
  stream: InternshipStream;
  objectives: string[];
  techStack: string[];
  prerequisites: string[];
  duration: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  resources: Resource[];
  milestones: ProjectMilestone[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProjectMilestone {
  id: string;
  projectId: string;
  title: string;
  description: string;
  order: number;
  dueDate?: Date;
  deliverables: string[];
}

export interface StudentProject {
  id: string;
  studentId: string;
  projectId: string;
  status: 'assigned' | 'in-progress' | 'review' | 'completed';
  startDate: Date;
  endDate?: Date;
  customProposal?: ProjectProposal;
  milestoneProgress: MilestoneProgress[];
  dailyLogs: DailyLog[];
  overallProgress: number;
}

export interface ProjectProposal {
  id: string;
  studentId: string;
  title: string;
  description: string;
  pdfUrl?: string;
  status: 'pending' | 'approved' | 'rejected';
  adminFeedback?: string;
  submittedAt: Date;
  reviewedAt?: Date;
}

export interface MilestoneProgress {
  milestoneId: string;
  status: 'pending' | 'in-progress' | 'submitted' | 'approved' | 'needs-revision';
  submittedAt?: Date;
  adminFeedback?: string;
}

export interface DailyLog {
  id: string;
  studentProjectId: string;
  date: Date;
  description: string;
  githubUrl?: string;
  attachments?: Attachment[];
  hoursWorked: number;
  blockers?: string;
  adminComments?: AdminComment[];
}

export interface Attachment {
  id: string;
  name: string;
  url: string;
  type: string;
  size: number;
}

export interface AdminComment {
  id: string;
  adminId: string;
  adminName: string;
  comment: string;
  timestamp: Date;
}

// Communication System
export interface Announcement {
  id: string;
  title: string;
  content: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  targetAudience: 'all' | InternshipStream | 'selected';
  targetStudentIds?: string[];
  attachments?: Attachment[];
  isPublished: boolean;
  publishedAt?: Date;
  createdBy: string;
  createdAt: Date;
}

export interface HelpTicket {
  id: string;
  studentId: string;
  type: 'blocker' | 'feedback' | 'question' | 'bug' | 'other';
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'open' | 'in-progress' | 'resolved' | 'closed';
  attachments?: Attachment[];
  aiSuggestion?: string;
  adminResponses?: AdminComment[];
  createdAt: Date;
  updatedAt: Date;
  resolvedAt?: Date;
}

// Certificate System
export interface Certificate {
  id: string;
  studentId: string;
  certificateNumber: string;
  qrCode: string;
  pdfUrl: string;
  aiJourneySummary: string;
  feedback: string;
  futureDirections: string;
  issuedAt: Date;
  verificationUrl: string;
}

// Analytics Types
export interface StudentAnalytics {
  totalRegistered: number;
  totalInterviewed: number;
  totalSelected: number;
  totalRejected: number;
  totalActive: number;
  totalCompleted: number;
  byStream: Record<InternshipStream, number>;
  byCollege: Record<string, number>;
  averageProgress: number;
  averageInterviewScore: number;
}

export interface DashboardStats {
  registrations: {
    today: number;
    thisWeek: number;
    total: number;
  };
  interviews: {
    pending: number;
    completed: number;
    evaluated: number;
  };
  projects: {
    active: number;
    completed: number;
    behindSchedule: number;
  };
  certificates: {
    issued: number;
    pending: number;
  };
}

// AI Chat System
export interface ChatMessage {
  id: string;
  sessionId: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  metadata?: {
    moduleId?: string;
    questionId?: string;
    isVoice?: boolean;
    audioUrl?: string;
  };
}

export interface ChatSession {
  id: string;
  userId: string;
  type: 'faq' | 'course-help' | 'interview' | 'support';
  context?: Record<string, unknown>;
  messages: ChatMessage[];
  createdAt: Date;
  updatedAt: Date;
}

// Form Types
export interface RegistrationFormData {
  name: string;
  email: string;
  phone: string;
  college: College;
  collegeOther?: string;
  yearOfStudy: YearOfStudy;
  department: string;
  internshipStream: InternshipStream;
  internshipStartDate: string;
  internshipEndDate: string;
  specialRequests?: string;
}

export interface LoginFormData {
  email: string;
  password: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// Filter and Search Types
export interface StudentFilter {
  search?: string;
  college?: College;
  stream?: InternshipStream;
  status?: SelectionStatus;
  minScore?: number;
  maxScore?: number;
  sortBy?: 'name' | 'score' | 'progress' | 'date';
  sortOrder?: 'asc' | 'desc';
}

export interface SemanticSearchQuery {
  query: string;
  filters?: StudentFilter;
  limit?: number;
}
