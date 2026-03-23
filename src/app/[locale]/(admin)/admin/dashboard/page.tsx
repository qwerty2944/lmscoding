'use client';

import { useTranslations } from 'next-intl';
import { usePlatformAnalytics } from '@/features/use-analytics';
import { StatCard } from '@/components/dashboard/stat-card';
import { Card, CardHeader, CardTitle, CardContent, PageSpinner } from '@/components/ui';
import { Users, BookOpen, GraduationCap, Award, DollarSign, TrendingUp } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

export default function AdminDashboard() {
  const t = useTranslations();
  const { data, isLoading } = usePlatformAnalytics();

  if (isLoading) return <PageSpinner />;

  const analytics = data?.data;
  if (!analytics) return null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">관리자 {t('nav.dashboard')}</h1>
        <p className="mt-1 text-muted-foreground">플랫폼 현황을 한눈에 확인하세요</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <StatCard title={t('dashboard.totalUsers')} value={analytics.totalUsers} icon={<Users className="h-6 w-6" />} />
        <StatCard title={t('dashboard.totalCourses')} value={analytics.totalCourses} icon={<BookOpen className="h-6 w-6" />} />
        <StatCard title={t('dashboard.totalEnrollments')} value={analytics.totalEnrollments} icon={<GraduationCap className="h-6 w-6" />} />
        <StatCard title={t('dashboard.certificates')} value={analytics.totalCertificates} icon={<Award className="h-6 w-6" />} />
        <StatCard title={t('dashboard.activeStudents')} value={analytics.activeUsers} icon={<TrendingUp className="h-6 w-6" />} />
        <StatCard title={t('dashboard.totalRevenue')} value={formatCurrency(analytics.revenue)} icon={<DollarSign className="h-6 w-6" />} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>사용자 증가 추이</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex h-48 items-end gap-1">
              {analytics.userGrowth.slice(-14).map((d, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t bg-primary/60 transition-all hover:bg-primary"
                  style={{ height: `${(d.count / 15) * 100}%`, minHeight: '4px' }}
                  title={`${d.date}: ${d.count}명`}
                />
              ))}
            </div>
            <p className="mt-2 text-center text-xs text-muted-foreground">최근 14일</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>카테고리별 강좌 분포</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {analytics.courseDistribution.map((d) => (
                <div key={d.category} className="flex items-center justify-between">
                  <span className="text-sm font-medium capitalize">{d.category}</span>
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-24 rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: `${(d.count / Math.max(...analytics.courseDistribution.map((x) => x.count))) * 100}%` }}
                      />
                    </div>
                    <span className="text-sm text-muted-foreground">{d.count}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
