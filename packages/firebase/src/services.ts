import type {
  Student,
  Admin,
  Course,
  Project,
  InterviewSession,
  StudentCourseProgress,
  StudentProject,
  Announcement,
  HelpTicket,
  Certificate,
  ActivityLog,
  ChatSession,
  ProjectProposal,
  DailyLog,
  StudentFilter,
  PaginatedResponse,
} from '@marlion/types';
import {
  getDocument,
  setDocument,
  updateDocument,
  deleteDocument,
  queryDocuments,
  getAllDocuments,
  where,
  orderBy,
  limit,
  generateDocId,
  serverTimestamp,
} from './firestore';
import { COLLECTIONS } from './config';

// Student Services
export const studentService = {
  async getById(id: string): Promise<Student | null> {
    return getDocument<Student>(COLLECTIONS.STUDENTS, id);
  },

  async create(student: Omit<Student, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    const id = generateDocId(COLLECTIONS.STUDENTS);
    await setDocument(COLLECTIONS.STUDENTS, id, {
      ...student,
      createdAt: serverTimestamp(),
    });
    return id;
  },

  async update(id: string, data: Partial<Student>): Promise<void> {
    await updateDocument(COLLECTIONS.STUDENTS, id, data);
  },

  async delete(id: string): Promise<void> {
    await deleteDocument(COLLECTIONS.STUDENTS, id);
  },

  async getAll(): Promise<Student[]> {
    return getAllDocuments<Student>(COLLECTIONS.STUDENTS);
  },

  async getByEmail(email: string): Promise<Student | null> {
    const results = await queryDocuments<Student>(COLLECTIONS.STUDENTS, [
      where('email', '==', email),
      limit(1),
    ]);
    return results[0] || null;
  },

  async getByStatus(status: string): Promise<Student[]> {
    return queryDocuments<Student>(COLLECTIONS.STUDENTS, [
      where('selectionStatus', '==', status),
      orderBy('createdAt', 'desc'),
    ]);
  },

  async getFiltered(filter: StudentFilter): Promise<Student[]> {
    const constraints = [];

    if (filter.college) {
      constraints.push(where('college', '==', filter.college));
    }
    if (filter.stream) {
      constraints.push(where('internshipStream', '==', filter.stream));
    }
    if (filter.status) {
      constraints.push(where('selectionStatus', '==', filter.status));
    }

    return queryDocuments<Student>(COLLECTIONS.STUDENTS, constraints);
  },
};

// Admin Services
export const adminService = {
  async getById(id: string): Promise<Admin | null> {
    return getDocument<Admin>(COLLECTIONS.ADMINS, id);
  },

  async getByEmail(email: string): Promise<Admin | null> {
    const results = await queryDocuments<Admin>(COLLECTIONS.ADMINS, [
      where('email', '==', email),
      limit(1),
    ]);
    return results[0] || null;
  },

  async create(admin: Omit<Admin, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    const id = generateDocId(COLLECTIONS.ADMINS);
    await setDocument(COLLECTIONS.ADMINS, id, {
      ...admin,
      createdAt: serverTimestamp(),
    });
    return id;
  },
};

// Course Services
export const courseService = {
  async getById(id: string): Promise<Course | null> {
    return getDocument<Course>(COLLECTIONS.COURSES, id);
  },

  async getAll(): Promise<Course[]> {
    return getAllDocuments<Course>(COLLECTIONS.COURSES);
  },

  async getPublished(): Promise<Course[]> {
    return queryDocuments<Course>(COLLECTIONS.COURSES, [
      where('isPublished', '==', true),
      orderBy('createdAt', 'desc'),
    ]);
  },

  async getByStream(stream: string): Promise<Course[]> {
    return queryDocuments<Course>(COLLECTIONS.COURSES, [
      where('stream', '==', stream),
      where('isPublished', '==', true),
    ]);
  },

  async create(course: Omit<Course, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    const id = generateDocId(COLLECTIONS.COURSES);
    await setDocument(COLLECTIONS.COURSES, id, {
      ...course,
      createdAt: serverTimestamp(),
    });
    return id;
  },

  async update(id: string, data: Partial<Course>): Promise<void> {
    await updateDocument(COLLECTIONS.COURSES, id, data);
  },

  async delete(id: string): Promise<void> {
    await deleteDocument(COLLECTIONS.COURSES, id);
  },
};

// Project Services
export const projectService = {
  async getById(id: string): Promise<Project | null> {
    return getDocument<Project>(COLLECTIONS.PROJECTS, id);
  },

  async getAll(): Promise<Project[]> {
    return getAllDocuments<Project>(COLLECTIONS.PROJECTS);
  },

  async getActive(): Promise<Project[]> {
    return queryDocuments<Project>(COLLECTIONS.PROJECTS, [
      where('isActive', '==', true),
      orderBy('createdAt', 'desc'),
    ]);
  },

  async create(project: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    const id = generateDocId(COLLECTIONS.PROJECTS);
    await setDocument(COLLECTIONS.PROJECTS, id, {
      ...project,
      createdAt: serverTimestamp(),
    });
    return id;
  },

  async update(id: string, data: Partial<Project>): Promise<void> {
    await updateDocument(COLLECTIONS.PROJECTS, id, data);
  },
};

// Interview Services
export const interviewService = {
  async getById(id: string): Promise<InterviewSession | null> {
    return getDocument<InterviewSession>(COLLECTIONS.INTERVIEW_SESSIONS, id);
  },

  async getByStudentId(studentId: string): Promise<InterviewSession | null> {
    const results = await queryDocuments<InterviewSession>(COLLECTIONS.INTERVIEW_SESSIONS, [
      where('studentId', '==', studentId),
      limit(1),
    ]);
    return results[0] || null;
  },

  async create(session: Omit<InterviewSession, 'id'>): Promise<string> {
    const id = generateDocId(COLLECTIONS.INTERVIEW_SESSIONS);
    await setDocument(COLLECTIONS.INTERVIEW_SESSIONS, id, session);
    return id;
  },

  async update(id: string, data: Partial<InterviewSession>): Promise<void> {
    await updateDocument(COLLECTIONS.INTERVIEW_SESSIONS, id, data);
  },
};

// Student Course Progress Services
export const progressService = {
  async getByStudentAndCourse(
    studentId: string,
    courseId: string
  ): Promise<StudentCourseProgress | null> {
    const results = await queryDocuments<StudentCourseProgress>(
      COLLECTIONS.STUDENT_COURSE_PROGRESS,
      [where('studentId', '==', studentId), where('courseId', '==', courseId), limit(1)]
    );
    return results[0] || null;
  },

  async getByStudent(studentId: string): Promise<StudentCourseProgress[]> {
    return queryDocuments<StudentCourseProgress>(COLLECTIONS.STUDENT_COURSE_PROGRESS, [
      where('studentId', '==', studentId),
    ]);
  },

  async create(progress: Omit<StudentCourseProgress, 'id'>): Promise<string> {
    const id = generateDocId(COLLECTIONS.STUDENT_COURSE_PROGRESS);
    await setDocument(COLLECTIONS.STUDENT_COURSE_PROGRESS, id, progress);
    return id;
  },

  async update(id: string, data: Partial<StudentCourseProgress>): Promise<void> {
    await updateDocument(COLLECTIONS.STUDENT_COURSE_PROGRESS, id, data);
  },
};

// Student Project Services
export const studentProjectService = {
  async getById(id: string): Promise<StudentProject | null> {
    return getDocument<StudentProject>(COLLECTIONS.STUDENT_PROJECTS, id);
  },

  async getByStudent(studentId: string): Promise<StudentProject | null> {
    const results = await queryDocuments<StudentProject>(COLLECTIONS.STUDENT_PROJECTS, [
      where('studentId', '==', studentId),
      limit(1),
    ]);
    return results[0] || null;
  },

  async create(studentProject: Omit<StudentProject, 'id'>): Promise<string> {
    const id = generateDocId(COLLECTIONS.STUDENT_PROJECTS);
    await setDocument(COLLECTIONS.STUDENT_PROJECTS, id, studentProject);
    return id;
  },

  async update(id: string, data: Partial<StudentProject>): Promise<void> {
    await updateDocument(COLLECTIONS.STUDENT_PROJECTS, id, data);
  },
};

// Announcement Services
export const announcementService = {
  async getById(id: string): Promise<Announcement | null> {
    return getDocument<Announcement>(COLLECTIONS.ANNOUNCEMENTS, id);
  },

  async getPublished(): Promise<Announcement[]> {
    return queryDocuments<Announcement>(COLLECTIONS.ANNOUNCEMENTS, [
      where('isPublished', '==', true),
      orderBy('publishedAt', 'desc'),
    ]);
  },

  async create(announcement: Omit<Announcement, 'id' | 'createdAt'>): Promise<string> {
    const id = generateDocId(COLLECTIONS.ANNOUNCEMENTS);
    await setDocument(COLLECTIONS.ANNOUNCEMENTS, id, {
      ...announcement,
      createdAt: serverTimestamp(),
    });
    return id;
  },

  async update(id: string, data: Partial<Announcement>): Promise<void> {
    await updateDocument(COLLECTIONS.ANNOUNCEMENTS, id, data);
  },

  async delete(id: string): Promise<void> {
    await deleteDocument(COLLECTIONS.ANNOUNCEMENTS, id);
  },
};

// Help Ticket Services
export const helpTicketService = {
  async getById(id: string): Promise<HelpTicket | null> {
    return getDocument<HelpTicket>(COLLECTIONS.HELP_TICKETS, id);
  },

  async getByStudent(studentId: string): Promise<HelpTicket[]> {
    return queryDocuments<HelpTicket>(COLLECTIONS.HELP_TICKETS, [
      where('studentId', '==', studentId),
      orderBy('createdAt', 'desc'),
    ]);
  },

  async getAll(): Promise<HelpTicket[]> {
    return queryDocuments<HelpTicket>(COLLECTIONS.HELP_TICKETS, [
      orderBy('createdAt', 'desc'),
    ]);
  },

  async create(ticket: Omit<HelpTicket, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    const id = generateDocId(COLLECTIONS.HELP_TICKETS);
    await setDocument(COLLECTIONS.HELP_TICKETS, id, {
      ...ticket,
      createdAt: serverTimestamp(),
    });
    return id;
  },

  async update(id: string, data: Partial<HelpTicket>): Promise<void> {
    await updateDocument(COLLECTIONS.HELP_TICKETS, id, data);
  },
};

// Certificate Services
export const certificateService = {
  async getById(id: string): Promise<Certificate | null> {
    return getDocument<Certificate>(COLLECTIONS.CERTIFICATES, id);
  },

  async getByStudent(studentId: string): Promise<Certificate | null> {
    const results = await queryDocuments<Certificate>(COLLECTIONS.CERTIFICATES, [
      where('studentId', '==', studentId),
      limit(1),
    ]);
    return results[0] || null;
  },

  async create(certificate: Omit<Certificate, 'id'>): Promise<string> {
    const id = generateDocId(COLLECTIONS.CERTIFICATES);
    await setDocument(COLLECTIONS.CERTIFICATES, id, certificate);
    return id;
  },

  async getByNumber(certificateNumber: string): Promise<Certificate | null> {
    const results = await queryDocuments<Certificate>(COLLECTIONS.CERTIFICATES, [
      where('certificateNumber', '==', certificateNumber),
      limit(1),
    ]);
    return results[0] || null;
  },
};

// Activity Log Services
export const activityLogService = {
  async create(log: Omit<ActivityLog, 'id' | 'timestamp'>): Promise<string> {
    const id = generateDocId(COLLECTIONS.ACTIVITY_LOGS);
    await setDocument(COLLECTIONS.ACTIVITY_LOGS, id, {
      ...log,
      timestamp: serverTimestamp(),
    });
    return id;
  },

  async getByUser(userId: string): Promise<ActivityLog[]> {
    return queryDocuments<ActivityLog>(COLLECTIONS.ACTIVITY_LOGS, [
      where('userId', '==', userId),
      orderBy('timestamp', 'desc'),
      limit(100),
    ]);
  },
};

// Chat Session Services
export const chatService = {
  async getById(id: string): Promise<ChatSession | null> {
    return getDocument<ChatSession>(COLLECTIONS.CHAT_SESSIONS, id);
  },

  async create(session: Omit<ChatSession, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    const id = generateDocId(COLLECTIONS.CHAT_SESSIONS);
    await setDocument(COLLECTIONS.CHAT_SESSIONS, id, {
      ...session,
      createdAt: serverTimestamp(),
    });
    return id;
  },

  async update(id: string, data: Partial<ChatSession>): Promise<void> {
    await updateDocument(COLLECTIONS.CHAT_SESSIONS, id, data);
  },
};

// Daily Log Services
export const dailyLogService = {
  async getByStudentProject(studentProjectId: string): Promise<DailyLog[]> {
    return queryDocuments<DailyLog>(COLLECTIONS.DAILY_LOGS, [
      where('studentProjectId', '==', studentProjectId),
      orderBy('date', 'desc'),
    ]);
  },

  async create(log: Omit<DailyLog, 'id'>): Promise<string> {
    const id = generateDocId(COLLECTIONS.DAILY_LOGS);
    await setDocument(COLLECTIONS.DAILY_LOGS, id, log);
    return id;
  },

  async update(id: string, data: Partial<DailyLog>): Promise<void> {
    await updateDocument(COLLECTIONS.DAILY_LOGS, id, data);
  },
};

// Project Proposal Services
export const proposalService = {
  async getById(id: string): Promise<ProjectProposal | null> {
    return getDocument<ProjectProposal>(COLLECTIONS.PROJECT_PROPOSALS, id);
  },

  async getByStudent(studentId: string): Promise<ProjectProposal | null> {
    const results = await queryDocuments<ProjectProposal>(COLLECTIONS.PROJECT_PROPOSALS, [
      where('studentId', '==', studentId),
      orderBy('submittedAt', 'desc'),
      limit(1),
    ]);
    return results[0] || null;
  },

  async getPending(): Promise<ProjectProposal[]> {
    return queryDocuments<ProjectProposal>(COLLECTIONS.PROJECT_PROPOSALS, [
      where('status', '==', 'pending'),
      orderBy('submittedAt', 'asc'),
    ]);
  },

  async create(proposal: Omit<ProjectProposal, 'id'>): Promise<string> {
    const id = generateDocId(COLLECTIONS.PROJECT_PROPOSALS);
    await setDocument(COLLECTIONS.PROJECT_PROPOSALS, id, proposal);
    return id;
  },

  async update(id: string, data: Partial<ProjectProposal>): Promise<void> {
    await updateDocument(COLLECTIONS.PROJECT_PROPOSALS, id, data);
  },
};
