import {
  mockUsers, mockCourses, mockModules, mockLessons,
  mockQuizzes, mockQuestions, mockQuizAttempts,
  mockEnrollments, mockLessonProgress,
  mockCertificates, mockAnnouncements,
} from './data';
import type {
  User, Course, Module, Lesson, Quiz, Question, QuizAttempt,
  Enrollment, LessonProgress, Certificate, Announcement,
} from '@/types';

// In-memory database - mutable copies of mock data
class InMemoryDB {
  users: User[];
  courses: Course[];
  modules: Module[];
  lessons: Lesson[];
  quizzes: Quiz[];
  questions: Question[];
  quizAttempts: QuizAttempt[];
  enrollments: Enrollment[];
  lessonProgress: LessonProgress[];
  certificates: Certificate[];
  announcements: Announcement[];

  // Simple token -> userId map for auth
  sessions: Map<string, string>;

  constructor() {
    this.users = structuredClone(mockUsers);
    this.courses = structuredClone(mockCourses);
    this.modules = structuredClone(mockModules);
    this.lessons = structuredClone(mockLessons);
    this.quizzes = structuredClone(mockQuizzes);
    this.questions = structuredClone(mockQuestions);
    this.quizAttempts = structuredClone(mockQuizAttempts);
    this.enrollments = structuredClone(mockEnrollments);
    this.lessonProgress = structuredClone(mockLessonProgress);
    this.certificates = structuredClone(mockCertificates);
    this.announcements = structuredClone(mockAnnouncements);
    this.sessions = new Map();

    // Populate module lessons
    this.modules.forEach((mod) => {
      mod.lessons = this.lessons.filter((l) => l.moduleId === mod.id);
    });

    // Populate quiz questions
    this.quizzes.forEach((quiz) => {
      quiz.questions = this.questions.filter((q) => q.quizId === quiz.id);
    });
  }

  getUserByToken(token: string): User | undefined {
    const userId = this.sessions.get(token);
    if (!userId) return undefined;
    return this.users.find((u) => u.id === userId);
  }
}

// Singleton
const globalForDb = globalThis as unknown as { db: InMemoryDB };
export const db = globalForDb.db || new InMemoryDB();
if (process.env.NODE_ENV !== 'production') globalForDb.db = db;
