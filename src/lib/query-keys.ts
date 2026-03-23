export const queryKeys = {
  auth: {
    me: ['auth', 'me'] as const,
  },
  courses: {
    all: ['courses'] as const,
    list: (filters?: Record<string, unknown>) => ['courses', 'list', filters] as const,
    detail: (id: string) => ['courses', 'detail', id] as const,
    modules: (courseId: string) => ['courses', courseId, 'modules'] as const,
    enrolled: ['courses', 'enrolled'] as const,
    instructor: (instructorId: string) => ['courses', 'instructor', instructorId] as const,
  },
  lessons: {
    detail: (id: string) => ['lessons', 'detail', id] as const,
    byCourse: (courseId: string) => ['lessons', 'course', courseId] as const,
  },
  quizzes: {
    detail: (id: string) => ['quizzes', 'detail', id] as const,
    byCourse: (courseId: string) => ['quizzes', 'course', courseId] as const,
    attempts: (quizId: string) => ['quizzes', quizId, 'attempts'] as const,
  },
  progress: {
    course: (courseId: string) => ['progress', 'course', courseId] as const,
    lesson: (lessonId: string) => ['progress', 'lesson', lessonId] as const,
    all: ['progress'] as const,
  },
  certificates: {
    all: ['certificates'] as const,
    detail: (id: string) => ['certificates', 'detail', id] as const,
    byUser: (userId: string) => ['certificates', 'user', userId] as const,
  },
  announcements: {
    all: ['announcements'] as const,
    list: (filters?: Record<string, unknown>) => ['announcements', 'list', filters] as const,
    detail: (id: string) => ['announcements', 'detail', id] as const,
  },
  users: {
    all: ['users'] as const,
    list: (filters?: Record<string, unknown>) => ['users', 'list', filters] as const,
    detail: (id: string) => ['users', 'detail', id] as const,
  },
  analytics: {
    platform: ['analytics', 'platform'] as const,
    course: (courseId: string) => ['analytics', 'course', courseId] as const,
    instructor: (instructorId: string) => ['analytics', 'instructor', instructorId] as const,
  },
  enrollments: {
    all: ['enrollments'] as const,
  },
} as const;
