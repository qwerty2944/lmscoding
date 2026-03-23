'use client';

import { useTranslations } from 'next-intl';
import { useEnrollments } from '@/features/use-progress';
import { CourseCard } from '@/components/course/course-card';
import { Tabs, TabsList, TabsTrigger, TabsContent, PageSpinner, EmptyState } from '@/components/ui';
import { GraduationCap } from 'lucide-react';

export default function MyLearningPage() {
  const t = useTranslations();
  const { data, isLoading } = useEnrollments();

  if (isLoading) return <PageSpinner />;

  const enrollments = data?.data || [];
  const inProgress = enrollments.filter((e) => !e.progress.completedAt);
  const completed = enrollments.filter((e) => e.progress.completedAt);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">{t('nav.myLearning')}</h1>
        <p className="mt-1 text-muted-foreground">수강 중인 강좌와 완료한 강좌를 확인하세요</p>
      </div>

      <Tabs defaultValue="in-progress">
        <TabsList>
          <TabsTrigger value="in-progress">학습 중 ({inProgress.length})</TabsTrigger>
          <TabsTrigger value="completed">완료 ({completed.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="in-progress">
          {inProgress.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {inProgress.map((enrollment) => (
                <CourseCard
                  key={enrollment.id}
                  course={enrollment.course!}
                  progress={enrollment.progress.progressPercent}
                  showProgress
                  href={`/courses/${enrollment.courseId}`}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={<GraduationCap className="h-12 w-12" />}
              title="학습 중인 강좌가 없습니다"
              description="새로운 강좌를 수강신청해보세요"
            />
          )}
        </TabsContent>

        <TabsContent value="completed">
          {completed.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {completed.map((enrollment) => (
                <CourseCard
                  key={enrollment.id}
                  course={enrollment.course!}
                  progress={100}
                  showProgress
                  href={`/courses/${enrollment.courseId}`}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={<GraduationCap className="h-12 w-12" />}
              title="완료한 강좌가 없습니다"
              description="강좌를 끝까지 수강하면 여기에 표시됩니다"
            />
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
