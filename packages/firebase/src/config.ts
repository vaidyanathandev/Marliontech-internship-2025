import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';
import { getStorage, FirebaseStorage } from 'firebase/storage';

// Firebase configuration - these values should be set via environment variables
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

// Initialize Firebase
let app: FirebaseApp;
let auth: Auth;
let db: Firestore;
let storage: FirebaseStorage;

export function initializeFirebase(): FirebaseApp {
  if (!getApps().length) {
    app = initializeApp(firebaseConfig);
  } else {
    app = getApps()[0];
  }
  return app;
}

export function getFirebaseAuth(): Auth {
  if (!auth) {
    const app = initializeFirebase();
    auth = getAuth(app);
  }
  return auth;
}

export function getFirebaseDb(): Firestore {
  if (!db) {
    const app = initializeFirebase();
    db = getFirestore(app);
  }
  return db;
}

export function getFirebaseStorage(): FirebaseStorage {
  if (!storage) {
    const app = initializeFirebase();
    storage = getStorage(app);
  }
  return storage;
}

// Collection names
export const COLLECTIONS = {
  USERS: 'users',
  STUDENTS: 'students',
  ADMINS: 'admins',
  COURSES: 'courses',
  COURSE_MODULES: 'courseModules',
  PROJECTS: 'projects',
  STUDENT_PROJECTS: 'studentProjects',
  INTERVIEW_SESSIONS: 'interviewSessions',
  INTERVIEW_RESPONSES: 'interviewResponses',
  STUDENT_COURSE_PROGRESS: 'studentCourseProgress',
  ANNOUNCEMENTS: 'announcements',
  HELP_TICKETS: 'helpTickets',
  CERTIFICATES: 'certificates',
  ACTIVITY_LOGS: 'activityLogs',
  CHAT_SESSIONS: 'chatSessions',
  PROJECT_PROPOSALS: 'projectProposals',
  DAILY_LOGS: 'dailyLogs',
} as const;

// Storage paths
export const STORAGE_PATHS = {
  PROFILE_IMAGES: 'profile-images',
  COURSE_VIDEOS: 'course-videos',
  COURSE_THUMBNAILS: 'course-thumbnails',
  PROJECT_ATTACHMENTS: 'project-attachments',
  CERTIFICATES: 'certificates',
  PROPOSALS: 'proposals',
  DAILY_LOG_ATTACHMENTS: 'daily-log-attachments',
} as const;
