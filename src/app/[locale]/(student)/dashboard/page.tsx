'use client';

import { useTranslations } from 'next-intl';
import { useAuthStore } from '@/stores/auth-store';
import { useEnrollments } from '@/features/use-progress';
import { useCertificates } from '@/features/use-certificates';
import { StatCard } from '@/components/dashboard/stat-card';
import { CourseCard } from '@/components/course/course-card';
import { Card, CardHeader, CardTitle, CardContent, PageSpinner, EmptyState } from '@/components/ui';
import { BookOpen, GraduationCap, Award, TrendingUp } from 'lucide-react';
import { Link } from '@/i18n/routing';
import { Button } from '@/components/ui';

export default function StudentDashboard() {
  const t = useTranslations();
  const user = useAuthStore((s) => s.user);
  const { data: enrollmentsData, isLoading: enrollLoading } = useEnrollments();
  const { data: certsData, isLoading: certsLoading } = useCertificates();

  if (enrollLoading || certsLoading) return <PageSpinner />;

  const enrollments = enrollmentsData?.data || [];
  const certificates = certsData?.data || [];
  const inProgress = enrollments.filter((e) => !e.progress.completedAt);
  const completed = enrollments.filter((e) => e.progress.completedAt);
  const avgProgress = enrollments.length > 0
    ? Math.round(enrollments.reduce((sum, e) => sum + e.progress.progressPercent, 0) / enrollments.length)
    : 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">
          {t('dashboard.welcome')}, {user?.name}!
        </h1>
        <p className="mt-1 text-muted-foreground">학습 현황을 확인하세요</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title={t('dashboard.enrolledCourses')}
          value={enrollments.length}
          icon={<BookOpen className="h-6 w-6" />}
        />
        <StatCard
          title={t('dashboard.completedCourses')}
          value={completed.length}
          icon={<GraduationCap className="h-6 w-6" />}
        />
        <StatCard
          title={t('dashboard.certificates')}
          value={certificates.length}
          icon={<Award className="h-6 w-6" />}
        />
        <StatCard
          title="평균 진도율"
          value={`${avgProgress}%`}
          icon={<TrendingUp className="h-6 w-6" />}
        />
      </div>

      {/* Continue Learning */}
      {inProgress.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>{t('dashboard.continueLearning')}</CardTitle>
              <Link href="/my-learning">
                <Button variant="link" size="sm">{t('common.viewAll')}</Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {inProgress.slice(0, 3).map((enrollment) => (
                <CourseCard
                  key={enrollment.id}
                  course={enrollment.course!}
                  progress={enrollment.progress.progressPercent}
                  showProgress
                  href={`/courses/${enrollment.courseId}`}
                />
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {enrollments.length === 0 && (
        <EmptyState
          icon={<BookOpen className="h-12 w-12" />}
          title="수강 중인 강좌가 없습니다"
          description="강좌를 둘러보고 학습을 시작하세요"
          action={
            <Link href="/courses">
              <Button>강좌 둘러보기</Button>
            </Link>
          }
        />
      )}
    </div>
  );
}
