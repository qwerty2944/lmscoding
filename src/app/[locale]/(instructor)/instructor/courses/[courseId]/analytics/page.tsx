'use client';

import { use } from 'react';
import { useCourse } from '@/features/use-courses';
import { useCourseAnalytics } from '@/features/use-analytics';
import { StatCard } from '@/components/dashboard/stat-card';
import { Card, CardHeader, CardTitle, CardContent, PageSpinner, Button } from '@/components/ui';
import { Users, TrendingUp, DollarSign, BarChart3 } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

export default function CourseAnalyticsPage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = use(params);
  const { data: courseData, isLoading: courseLoading } = useCourse(courseId);
  const { data: analyticsData, isLoading: analyticsLoading } = useCourseAnalytics(courseId);

  if (courseLoading || analyticsLoading) return <PageSpinner />;

  const course = courseData?.data;
  const analytics = analyticsData?.data;

  if (!course || !analytics) return <div>데이터를 불러올 수 없습니다</div>;

  return (
    <div className="space-y-6">
      <div>
        <Button variant="ghost" onClick={() => window.history.back()}>&larr; 뒤로</Button>
        <h1 className="mt-2 text-2xl font-bold text-foreground">강좌 분석</h1>
        <p className="mt-1 text-muted-foreground">{course.title}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="총 수강생"
          value={analytics.totalEnrollments}
          icon={<Users className="h-6 w-6" />}
        />
        <StatCard
          title="활동 수강생"
          value={analytics.activeStudents}
          icon={<TrendingUp className="h-6 w-6" />}
        />
        <StatCard
          title="완료율"
          value={`${analytics.completionRate}%`}
          icon={<BarChart3 className="h-6 w-6" />}
        />
        <StatCard
          title="총 수익"
          value={formatCurrency(analytics.revenueTotal)}
          icon={<DollarSign className="h-6 w-6" />}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>수강신청 추이</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex h-48 items-end gap-1">
              {analytics.enrollmentTrend.slice(-14).map((d, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t bg-primary/60 transition-all hover:bg-primary"
                  style={{ height: `${(d.count / 12) * 100}%`, minHeight: '4px' }}
                  title={`${d.date}: ${d.count}명`}
                />
              ))}
            </div>
            <p className="mt-2 text-center text-xs text-muted-foreground">최근 14일</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>강좌 통계</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">평균 평점</span>
                <span className="font-semibold">{analytics.averageRating} / 5.0</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">평균 진도</span>
                <span className="font-semibold">{analytics.averageProgress}%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">전체 레슨</span>
                <span className="font-semibold">{course.totalLessons}개</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">퀴즈 수</span>
                <span className="font-semibold">{(course as { modules?: { lessons: { type: string }[] }[] }).modules?.reduce((sum, m) => sum + m.lessons.filter(l => l.type === 'quiz').length, 0) || 0}개</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
