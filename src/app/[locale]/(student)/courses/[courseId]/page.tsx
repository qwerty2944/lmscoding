'use client';

import { use } from 'react';
import { useTranslations } from 'next-intl';
import { useCourse, useEnrollCourse, useCourseQuizzes } from '@/features/use-courses';
import { useEnrollments } from '@/features/use-progress';
import { useAuthStore } from '@/stores/auth-store';
import { Link } from '@/i18n/routing';
import {
  Card, CardHeader, CardTitle, CardContent, Badge, Button,
  PageSpinner, Progress,
} from '@/components/ui';
import { Clock, BookOpen, Users, Star, CheckCircle, Play, FileQuestion } from 'lucide-react';
import { formatDuration, formatCurrency } from '@/lib/utils';

const levelLabels = { beginner: '초급', intermediate: '중급', advanced: '고급' };

export default function CourseDetailPage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = use(params);
  const t = useTranslations();
  const user = useAuthStore((s) => s.user);
  const { data: courseData, isLoading } = useCourse(courseId);
  const { data: enrollmentsData } = useEnrollments();
  const { data: quizzesData } = useCourseQuizzes(courseId);
  const enrollMutation = useEnrollCourse();

  if (isLoading) return <PageSpinner />;
  if (!courseData?.data) return <div>강좌를 찾을 수 없습니다</div>;

  const course = courseData.data;
  const modules = course.modules || [];
  const quizzes = quizzesData?.data || [];
  const enrollment = enrollmentsData?.data?.find((e) => e.courseId === courseId);
  const isEnrolled = !!enrollment;

  return (
    <div className="space-y-6">
      <Button variant="ghost" onClick={() => window.history.back()}>
        &larr; {t('common.back')}
      </Button>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Content */}
        <div className="space-y-6 lg:col-span-2">
          <div>
            <div className="flex gap-2">
              <Badge variant="secondary">{course.category}</Badge>
              <Badge>{levelLabels[course.level]}</Badge>
            </div>
            <h1 className="mt-3 text-3xl font-bold text-foreground">{course.title}</h1>
            <p className="mt-2 text-muted-foreground">{course.description}</p>
            {course.instructor && (
              <p className="mt-2 text-sm text-muted-foreground">
                강사: <span className="font-medium text-foreground">{course.instructor.name}</span>
              </p>
            )}
          </div>

          {/* Progress (if enrolled) */}
          {enrollment && (
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">학습 진도</span>
                  <span className="text-sm text-muted-foreground">
                    {enrollment.progress.completedLessons}/{enrollment.progress.totalLessons} 레슨
                  </span>
                </div>
                <Progress value={enrollment.progress.progressPercent} className="mt-2" showLabel />
              </CardContent>
            </Card>
          )}

          {/* Curriculum */}
          <Card>
            <CardHeader>
              <CardTitle>{t('course.curriculum')}</CardTitle>
            </CardHeader>
            <CardContent>
              {modules.length > 0 ? (
                <div className="space-y-4">
                  {modules.map((mod, modIdx) => (
                    <div key={mod.id}>
                      <h4 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-xs text-primary">
                          {modIdx + 1}
                        </span>
                        {mod.title}
                      </h4>
                      <ul className="ml-8 mt-2 space-y-1">
                        {mod.lessons.map((lesson) => (
                          <li key={lesson.id}>
                            <Link
                              href={isEnrolled ? `/courses/${courseId}/lessons/${lesson.id}` : '#'}
                              className="flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors hover:bg-muted"
                            >
                              <span className="flex items-center gap-2">
                                {lesson.type === 'video' && <Play className="h-4 w-4 text-muted-foreground" />}
                                {lesson.type === 'code' && <BookOpen className="h-4 w-4 text-muted-foreground" />}
                                {lesson.type === 'text' && <BookOpen className="h-4 w-4 text-muted-foreground" />}
                                {lesson.title}
                                {lesson.isPreview && <Badge variant="outline">미리보기</Badge>}
                              </span>
                              <span className="text-xs text-muted-foreground">{lesson.duration}분</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">아직 커리큘럼이 없습니다.</p>
              )}
            </CardContent>
          </Card>

          {/* Quizzes */}
          {quizzes.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>퀴즈</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {quizzes.map((quiz) => (
                    <li key={quiz.id}>
                      <Link
                        href={isEnrolled ? `/courses/${courseId}/quizzes/${quiz.id}` : '#'}
                        className="flex items-center justify-between rounded-lg border border-border p-3 transition-colors hover:bg-muted"
                      >
                        <span className="flex items-center gap-2">
                          <FileQuestion className="h-5 w-5 text-primary" />
                          <div>
                            <p className="text-sm font-medium">{quiz.title}</p>
                            <p className="text-xs text-muted-foreground">
                              {quiz.questions.length}문제 · 합격 {quiz.passingScore}%
                            </p>
                          </div>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <Card>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="text-center">
                  <p className="text-3xl font-bold text-primary">
                    {course.price === 0 ? '무료' : formatCurrency(course.price)}
                  </p>
                </div>

                {isEnrolled ? (
                  <Link href={`/courses/${courseId}/lessons/${modules[0]?.lessons[0]?.id || ''}`}>
                    <Button className="w-full" disabled={!modules[0]?.lessons[0]}>
                      <CheckCircle className="h-4 w-4" />
                      {t('course.continue')}
                    </Button>
                  </Link>
                ) : (
                  <Button
                    className="w-full"
                    onClick={() => enrollMutation.mutate(courseId)}
                    isLoading={enrollMutation.isPending}
                  >
                    {t('course.enroll')}
                  </Button>
                )}

                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="h-4 w-4" /> {t('course.duration')}
                    </span>
                    <span className="font-medium">{formatDuration(course.duration)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-muted-foreground">
                      <BookOpen className="h-4 w-4" /> {t('course.lessons')}
                    </span>
                    <span className="font-medium">{course.totalLessons}개</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-muted-foreground">
                      <Users className="h-4 w-4" /> {t('course.enrolled')}
                    </span>
                    <span className="font-medium">{course.enrolledCount}명</span>
                  </div>
                  {course.rating > 0 && (
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2 text-muted-foreground">
                        <Star className="h-4 w-4" /> {t('course.rating')}
                      </span>
                      <span className="font-medium">{course.rating}</span>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
