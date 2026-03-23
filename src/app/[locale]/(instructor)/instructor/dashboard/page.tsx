'use client';

import { useTranslations } from 'next-intl';
import { useAuthStore } from '@/stores/auth-store';
import { useCourses } from '@/features/use-courses';
import { StatCard } from '@/components/dashboard/stat-card';
import { CourseCard } from '@/components/course/course-card';
import { Card, CardHeader, CardTitle, CardContent, PageSpinner, Button } from '@/components/ui';
import { BookOpen, Users, TrendingUp, DollarSign } from 'lucide-react';
import { Link } from '@/i18n/routing';

export default function InstructorDashboard() {
  const t = useTranslations();
  const user = useAuthStore((s) => s.user);
  const { data, isLoading } = useCourses({ instructorId: user?.id, pageSize: 50 });

  if (isLoading) return <PageSpinner />;

  const courses = data?.data || [];
  const totalStudents = courses.reduce((sum, c) => sum + c.enrolledCount, 0);
  const totalRevenue = courses.reduce((sum, c) => sum + c.price * c.enrolledCount, 0);
  const publishedCount = courses.filter((c) => c.status === 'published').length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            {t('dashboard.welcome')}, {user?.name}!
          </h1>
          <p className="mt-1 text-muted-foreground">강좌 현황을 확인하세요</p>
        </div>
        <Link href="/instructor/courses/new">
          <Button>{t('course.createCourse')}</Button>
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title={t('dashboard.totalCourses')}
          value={courses.length}
          icon={<BookOpen className="h-6 w-6" />}
          description={`${publishedCount}개 게시됨`}
        />
        <StatCard
          title={t('dashboard.totalStudents')}
          value={totalStudents}
          icon={<Users className="h-6 w-6" />}
        />
        <StatCard
          title={t('dashboard.totalRevenue')}
          value={`₩${totalRevenue.toLocaleString()}`}
          icon={<DollarSign className="h-6 w-6" />}
        />
        <StatCard
          title={t('dashboard.completionRate')}
          value="78%"
          icon={<TrendingUp className="h-6 w-6" />}
        />
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>내 강좌</CardTitle>
            <Link href="/instructor/courses">
              <Button variant="link" size="sm">{t('common.viewAll')}</Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {courses.slice(0, 6).map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                href={`/instructor/courses/${course.id}/edit`}
              />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
