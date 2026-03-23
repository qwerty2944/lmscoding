// ===== User =====
export type UserRole = 'student' | 'instructor' | 'admin';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  bio?: string;
  createdAt: string;
  updatedAt: string;
}

// ===== Course =====
export type CourseLevel = 'beginner' | 'intermediate' | 'advanced';
export type CourseStatus = 'draft' | 'published' | 'archived';
export type CourseCategory = 'javascript' | 'python' | 'react' | 'nextjs' | 'typescript' | 'nodejs' | 'database' | 'devops' | 'other';

export interface Course {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  thumbnail: string;
  instructorId: string;
  instructor?: User;
  category: CourseCategory;
  level: CourseLevel;
  status: CourseStatus;
  price: number;
  duration: number; // minutes
  totalLessons: number;
  enrolledCount: number;
  rating: number;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

// ===== Lesson =====
export type LessonType = 'video' | 'text' | 'code' | 'quiz';

export interface Lesson {
  id: string;
  courseId: string;
  moduleId: string;
  title: string;
  description: string;
  type: LessonType;
  content: string; // markdown or video URL
  duration: number; // minutes
  order: number;
  isPreview: boolean;
  codeTemplate?: string;
  codeSolution?: string;
  codeLanguage?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Module {
  id: string;
  courseId: string;
  title: string;
  description: string;
  order: number;
  lessons: Lesson[];
}

// ===== Quiz =====
export type QuestionType = 'multiple-choice' | 'multiple-select' | 'true-false' | 'code';

export interface QuizOption {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface Question {
  id: string;
  quizId: string;
  type: QuestionType;
  text: string;
  explanation: string;
  options: QuizOption[];
  codeTemplate?: string;
  expectedOutput?: string;
  points: number;
  order: number;
}

export interface Quiz {
  id: string;
  courseId: string;
  title: string;
  description: string;
  timeLimit: number; // minutes, 0 = unlimited
  passingScore: number; // percentage
  questions: Question[];
  totalPoints: number;
  createdAt: string;
  updatedAt: string;
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  userId: string;
  answers: Record<string, string[]>; // questionId -> selected option ids
  score: number;
  totalPoints: number;
  passed: boolean;
  startedAt: string;
  completedAt: string;
}

// ===== Progress =====
export interface LessonProgress {
  id: string;
  userId: string;
  courseId: string;
  lessonId: string;
  completed: boolean;
  watchedSeconds: number;
  totalSeconds: number;
  completedAt?: string;
  updatedAt: string;
}

export interface CourseProgress {
  courseId: string;
  userId: string;
  enrolledAt: string;
  completedLessons: number;
  totalLessons: number;
  progressPercent: number;
  lastAccessedAt: string;
  completedAt?: string;
}

export interface Enrollment {
  id: string;
  userId: string;
  courseId: string;
  course?: Course;
  progress: CourseProgress;
  enrolledAt: string;
}

// ===== Certificate =====
export interface Certificate {
  id: string;
  userId: string;
  courseId: string;
  course?: Course;
  user?: User;
  issueDate: string;
  certificateNumber: string;
  completionDate: string;
}

// ===== Announcement =====
export type AnnouncementPriority = 'low' | 'normal' | 'high' | 'urgent';

export interface Announcement {
  id: string;
  title: string;
  content: string;
  authorId: string;
  author?: User;
  priority: AnnouncementPriority;
  courseId?: string; // null = global
  isPublished: boolean;
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
}

// ===== Analytics =====
export interface CourseAnalytics {
  courseId: string;
  totalEnrollments: number;
  activeStudents: number;
  completionRate: number;
  averageRating: number;
  averageProgress: number;
  revenueTotal: number;
  enrollmentTrend: { date: string; count: number }[];
  completionTrend: { date: string; count: number }[];
}

export interface PlatformAnalytics {
  totalUsers: number;
  totalCourses: number;
  totalEnrollments: number;
  totalCertificates: number;
  activeUsers: number;
  revenue: number;
  userGrowth: { date: string; count: number }[];
  courseDistribution: { category: string; count: number }[];
  recentEnrollments: Enrollment[];
}

// ===== API =====
export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
  role: UserRole;
}

export interface AuthResponse {
  user: User;
  token: string;
}
