'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useAnnouncements, useCreateAnnouncement } from '@/features/use-announcements';
import {
  Card, CardContent, Badge, Button, PageSpinner, EmptyState,
  Dialog, DialogHeader, DialogTitle, DialogFooter, Input, Textarea, Select,
} from '@/components/ui';
import { Megaphone, Plus, Calendar } from 'lucide-react';
import { formatDate } from '@/lib/utils';

export default function InstructorAnnouncementsPage() {
  const t = useTranslations();
  const { data, isLoading } = useAnnouncements();
  const createAnnouncement = useCreateAnnouncement();
  const [showDialog, setShowDialog] = useState(false);
  const [form, setForm] = useState({ title: '', content: '', priority: 'normal' });

  const handleCreate = () => {
    createAnnouncement.mutate(
      { title: form.title, content: form.content, priority: form.priority as 'normal' },
      { onSuccess: () => { setShowDialog(false); setForm({ title: '', content: '', priority: 'normal' }); } }
    );
  };

  if (isLoading) return <PageSpinner />;

  const announcements = data?.data || [];

  const priorityColors = { low: 'secondary' as const, normal: 'default' as const, high: 'warning' as const, urgent: 'danger' as const };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">{t('announcement.title')}</h1>
        <Button onClick={() => setShowDialog(true)}>
          <Plus className="h-4 w-4" /> {t('announcement.create')}
        </Button>
      </div>

      {announcements.length > 0 ? (
        <div className="space-y-3">
          {announcements.map((ann) => (
            <Card key={ann.id}>
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <Badge variant={priorityColors[ann.priority]}>{ann.priority}</Badge>
                  <div className="flex-1">
                    <h3 className="font-semibold">{ann.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{ann.content}</p>
                    <p className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3" /> {formatDate(ann.createdAt)}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <EmptyState icon={<Megaphone className="h-12 w-12" />} title="공지사항이 없습니다" />
      )}

      <Dialog open={showDialog} onClose={() => setShowDialog(false)}>
        <DialogHeader>
          <DialogTitle>{t('announcement.create')}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <Input label="제목" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <Textarea label="내용" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} className="min-h-[120px]" />
          <Select
            label="중요도"
            value={form.priority}
            onChange={(e) => setForm({ ...form, priority: e.target.value })}
            options={[
              { value: 'low', label: '낮음' },
              { value: 'normal', label: '보통' },
              { value: 'high', label: '높음' },
              { value: 'urgent', label: '긴급' },
            ]}
          />
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setShowDialog(false)}>취소</Button>
          <Button onClick={handleCreate} isLoading={createAnnouncement.isPending} disabled={!form.title || !form.content}>등록</Button>
        </DialogFooter>
      </Dialog>
    </div>
  );
}
