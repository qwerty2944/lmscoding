'use client';

import { useTranslations } from 'next-intl';
import { useAnnouncements } from '@/features/use-announcements';
import { Card, CardContent, Badge, PageSpinner, EmptyState } from '@/components/ui';
import { Megaphone, Calendar } from 'lucide-react';
import { formatDate } from '@/lib/utils';

const priorityColors = {
  low: 'secondary' as const,
  normal: 'default' as const,
  high: 'warning' as const,
  urgent: 'danger' as const,
};

const priorityLabels = {
  low: '낮음',
  normal: '보통',
  high: '높음',
  urgent: '긴급',
};

export default function AnnouncementsPage() {
  const t = useTranslations();
  const { data, isLoading } = useAnnouncements();

  if (isLoading) return <PageSpinner />;

  const announcements = data?.data || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">{t('announcement.title')}</h1>
        <p className="mt-1 text-muted-foreground">최신 소식을 확인하세요</p>
      </div>

      {announcements.length > 0 ? (
        <div className="space-y-4">
          {announcements.map((ann) => (
            <Card key={ann.id}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <Badge variant={priorityColors[ann.priority]}>
                        {priorityLabels[ann.priority]}
                      </Badge>
                      {ann.courseId && <Badge variant="outline">강좌 공지</Badge>}
                    </div>
                    <h3 className="mt-2 text-lg font-semibold text-foreground">{ann.title}</h3>
                    <p className="mt-2 whitespace-pre-wrap text-sm text-muted-foreground">
                      {ann.content}
                    </p>
                    <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
                      <span>{ann.author?.name}</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {formatDate(ann.createdAt)}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<Megaphone className="h-12 w-12" />}
          title={t('announcement.noAnnouncements')}
        />
      )}
    </div>
  );
}
