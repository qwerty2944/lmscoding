'use client';

import { use, useState } from 'react';
import { useCourse, useAddModuleOrLesson } from '@/features/use-courses';
import {
  Card, CardHeader, CardTitle, CardContent, Button, Input, Select,
  PageSpinner, Dialog, DialogHeader, DialogTitle, DialogFooter, Badge,
} from '@/components/ui';
import { Plus, GripVertical, Play, Code, BookOpen, FileText } from 'lucide-react';

export default function CurriculumPage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = use(params);
  const { data, isLoading } = useCourse(courseId);
  const addMutation = useAddModuleOrLesson(courseId);
  const [showModuleDialog, setShowModuleDialog] = useState(false);
  const [showLessonDialog, setShowLessonDialog] = useState<string | null>(null);
  const [moduleTitle, setModuleTitle] = useState('');
  const [lessonForm, setLessonForm] = useState({ title: '', lessonType: 'video', duration: '30' });

  if (isLoading) return <PageSpinner />;
  const course = data?.data;
  const modules = course?.modules || [];

  const handleAddModule = () => {
    addMutation.mutate(
      { type: 'module', title: moduleTitle },
      { onSuccess: () => { setShowModuleDialog(false); setModuleTitle(''); } }
    );
  };

  const handleAddLesson = (moduleId: string) => {
    addMutation.mutate(
      { type: 'lesson', moduleId, title: lessonForm.title, lessonType: lessonForm.lessonType, duration: parseInt(lessonForm.duration) },
      { onSuccess: () => { setShowLessonDialog(null); setLessonForm({ title: '', lessonType: 'video', duration: '30' }); } }
    );
  };

  const typeIcons = { video: Play, code: Code, text: FileText, quiz: BookOpen };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">커리큘럼 빌더</h1>
          <p className="mt-1 text-muted-foreground">{course?.title}</p>
        </div>
        <Button onClick={() => setShowModuleDialog(true)}>
          <Plus className="h-4 w-4" /> 모듈 추가
        </Button>
      </div>

      {modules.length > 0 ? (
        <div className="space-y-4">
          {modules.map((mod, modIdx) => (
            <Card key={mod.id}>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <GripVertical className="h-5 w-5 cursor-grab text-muted-foreground" />
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                    {modIdx + 1}
                  </div>
                  <CardTitle className="text-base">{mod.title}</CardTitle>
                  <Badge variant="secondary">{mod.lessons.length}개 레슨</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {mod.lessons.map((lesson, lesIdx) => {
                    const Icon = typeIcons[lesson.type] || BookOpen;
                    return (
                      <div key={lesson.id} className="flex items-center gap-3 rounded-lg border border-border p-3">
                        <GripVertical className="h-4 w-4 cursor-grab text-muted-foreground" />
                        <span className="flex h-6 w-6 items-center justify-center rounded bg-muted text-xs">
                          {lesIdx + 1}
                        </span>
                        <Icon className="h-4 w-4 text-muted-foreground" />
                        <span className="flex-1 text-sm">{lesson.title}</span>
                        <span className="text-xs text-muted-foreground">{lesson.duration}분</span>
                        <Badge variant="outline" className="text-xs">{lesson.type}</Badge>
                      </div>
                    );
                  })}
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="mt-3"
                  onClick={() => setShowLessonDialog(mod.id)}
                >
                  <Plus className="h-4 w-4" /> 레슨 추가
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-muted-foreground">아직 모듈이 없습니다. 첫 모듈을 추가하세요.</p>
            <Button className="mt-4" onClick={() => setShowModuleDialog(true)}>
              <Plus className="h-4 w-4" /> 모듈 추가
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Add Module Dialog */}
      <Dialog open={showModuleDialog} onClose={() => setShowModuleDialog(false)}>
        <DialogHeader>
          <DialogTitle>새 모듈 추가</DialogTitle>
        </DialogHeader>
        <Input
          label="모듈 제목"
          value={moduleTitle}
          onChange={(e) => setModuleTitle(e.target.value)}
          placeholder="예: JavaScript 기초"
        />
        <DialogFooter>
          <Button variant="outline" onClick={() => setShowModuleDialog(false)}>취소</Button>
          <Button onClick={handleAddModule} isLoading={addMutation.isPending} disabled={!moduleTitle}>추가</Button>
        </DialogFooter>
      </Dialog>

      {/* Add Lesson Dialog */}
      <Dialog open={!!showLessonDialog} onClose={() => setShowLessonDialog(null)}>
        <DialogHeader>
          <DialogTitle>새 레슨 추가</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <Input
            label="레슨 제목"
            value={lessonForm.title}
            onChange={(e) => setLessonForm({ ...lessonForm, title: e.target.value })}
            placeholder="예: 변수와 데이터 타입"
          />
          <Select
            label="유형"
            value={lessonForm.lessonType}
            onChange={(e) => setLessonForm({ ...lessonForm, lessonType: e.target.value })}
            options={[
              { value: 'video', label: '동영상' },
              { value: 'text', label: '텍스트' },
              { value: 'code', label: '코드' },
            ]}
          />
          <Input
            label="소요 시간 (분)"
            type="number"
            value={lessonForm.duration}
            onChange={(e) => setLessonForm({ ...lessonForm, duration: e.target.value })}
          />
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setShowLessonDialog(null)}>취소</Button>
          <Button
            onClick={() => showLessonDialog && handleAddLesson(showLessonDialog)}
            isLoading={addMutation.isPending}
            disabled={!lessonForm.title}
          >
            추가
          </Button>
        </DialogFooter>
      </Dialog>
    </div>
  );
}
