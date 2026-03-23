'use client';

import { use, useEffect, useState } from 'react';
import { useCourse } from '@/features/use-courses';
import { useUpdateLessonProgress } from '@/features/use-progress';
import { Link } from '@/i18n/routing';
import {
  Card, CardContent, Button, Badge, PageSpinner, Progress,
} from '@/components/ui';
import { ChevronLeft, ChevronRight, CheckCircle, Play, Code, BookOpen } from 'lucide-react';
import type { Lesson, Module } from '@/types';
import dynamic from 'next/dynamic';

const CodeEditor = dynamic(() => import('@/components/code-editor/code-editor').then(m => ({ default: m.CodeEditor })), { ssr: false });

export default function LessonPage({ params }: { params: Promise<{ courseId: string; lessonId: string }> }) {
  const { courseId, lessonId } = use(params);
  const { data: courseData, isLoading } = useCourse(courseId);
  const updateProgress = useUpdateLessonProgress();
  const [completed, setCompleted] = useState(false);

  const course = courseData?.data;
  const modules = course?.modules || [];
  const allLessons = modules.flatMap((m) => m.lessons);
  const currentIdx = allLessons.findIndex((l) => l.id === lessonId);
  const lesson = allLessons[currentIdx];
  const prevLesson = currentIdx > 0 ? allLessons[currentIdx - 1] : null;
  const nextLesson = currentIdx < allLessons.length - 1 ? allLessons[currentIdx + 1] : null;

  const handleComplete = () => {
    setCompleted(true);
    updateProgress.mutate({
      lessonId,
      data: { completed: true, watchedSeconds: (lesson?.duration || 0) * 60 },
    });
  };

  if (isLoading) return <PageSpinner />;
  if (!lesson) return <div>레슨을 찾을 수 없습니다</div>;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <Link href={`/courses/${courseId}`}>
            <Button variant="ghost" size="sm">&larr; {course?.title}</Button>
          </Link>
          <h1 className="mt-2 text-xl font-bold text-foreground">{lesson.title}</h1>
          <p className="text-sm text-muted-foreground">{lesson.description}</p>
        </div>
        <Badge variant={lesson.type === 'video' ? 'default' : lesson.type === 'code' ? 'warning' : 'secondary'}>
          {lesson.type === 'video' ? '동영상' : lesson.type === 'code' ? '코드' : '텍스트'}
        </Badge>
      </div>

      {/* Lesson Content */}
      <Card>
        <CardContent className="p-6">
          {lesson.type === 'video' && (
            <div className="aspect-video rounded-lg bg-black flex items-center justify-center">
              <div className="text-center text-white">
                <Play className="mx-auto h-16 w-16 opacity-50" />
                <p className="mt-4 text-sm opacity-70">동영상 플레이어</p>
                <p className="text-xs opacity-50">(Mock - 실제 재생 불가)</p>
              </div>
            </div>
          )}

          {lesson.type === 'text' && (
            <div className="prose prose-sm dark:prose-invert max-w-none">
              <div className="whitespace-pre-wrap">{lesson.content}</div>
            </div>
          )}

          {lesson.type === 'code' && lesson.codeTemplate && (
            <div>
              <p className="mb-4 text-sm text-muted-foreground">{lesson.content}</p>
              <CodeEditor
                defaultCode={lesson.codeTemplate}
                language={lesson.codeLanguage || 'javascript'}
                solution={lesson.codeSolution}
              />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Navigation & Complete */}
      <div className="flex items-center justify-between">
        <div>
          {prevLesson && (
            <Link href={`/courses/${courseId}/lessons/${prevLesson.id}`}>
              <Button variant="outline" size="sm">
                <ChevronLeft className="h-4 w-4" /> 이전 레슨
              </Button>
            </Link>
          )}
        </div>

        <Button
          onClick={handleComplete}
          disabled={completed}
          variant={completed ? 'secondary' : 'primary'}
        >
          <CheckCircle className="h-4 w-4" />
          {completed ? '완료됨' : '레슨 완료'}
        </Button>

        <div>
          {nextLesson && (
            <Link href={`/courses/${courseId}/lessons/${nextLesson.id}`}>
              <Button variant="outline" size="sm">
                다음 레슨 <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          )}
        </div>
      </div>

      {/* Lesson sidebar/list */}
      <Card>
        <CardContent className="p-4">
          <h3 className="mb-3 text-sm font-semibold">커리큘럼</h3>
          <ul className="space-y-1">
            {allLessons.map((l, idx) => (
              <li key={l.id}>
                <Link
                  href={`/courses/${courseId}/lessons/${l.id}`}
                  className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${
                    l.id === lessonId ? 'bg-primary/10 text-primary font-medium' : 'text-muted-foreground hover:bg-muted'
                  }`}
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-muted text-xs">
                    {idx + 1}
                  </span>
                  {l.title}
                </Link>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
