import { NextResponse, type NextRequest } from 'next/server';
import { db } from '@/mocks/db';
import { generateId } from '@/lib/utils';
import type { Module, Lesson } from '@/types';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ courseId: string }> }
) {
  const { courseId } = await params;
  const modules = db.modules
    .filter((m) => m.courseId === courseId)
    .sort((a, b) => a.order - b.order)
    .map((m) => ({
      ...m,
      lessons: db.lessons
        .filter((l) => l.moduleId === m.id)
        .sort((a, b) => a.order - b.order),
    }));

  return NextResponse.json({ data: modules });
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ courseId: string }> }
) {
  const { courseId } = await params;
  const body = await request.json();

  if (body.type === 'module') {
    const existingModules = db.modules.filter((m) => m.courseId === courseId);
    const newModule: Module = {
      id: `mod-${generateId()}`,
      courseId,
      title: body.title || '새 모듈',
      description: body.description || '',
      order: existingModules.length + 1,
      lessons: [],
    };
    db.modules.push(newModule);
    return NextResponse.json({ data: newModule }, { status: 201 });
  }

  if (body.type === 'lesson') {
    const existingLessons = db.lessons.filter((l) => l.moduleId === body.moduleId);
    const now = new Date().toISOString();
    const newLesson: Lesson = {
      id: `lesson-${generateId()}`,
      courseId,
      moduleId: body.moduleId,
      title: body.title || '새 레슨',
      description: body.description || '',
      type: body.lessonType || 'video',
      content: body.content || '',
      duration: body.duration || 0,
      order: existingLessons.length + 1,
      isPreview: body.isPreview || false,
      codeTemplate: body.codeTemplate,
      codeSolution: body.codeSolution,
      codeLanguage: body.codeLanguage,
      createdAt: now,
      updatedAt: now,
    };
    db.lessons.push(newLesson);

    // Update module lessons and course total
    const modIdx = db.modules.findIndex((m) => m.id === body.moduleId);
    if (modIdx !== -1) db.modules[modIdx].lessons.push(newLesson);
    const courseIdx = db.courses.findIndex((c) => c.id === courseId);
    if (courseIdx !== -1) db.courses[courseIdx].totalLessons += 1;

    return NextResponse.json({ data: newLesson }, { status: 201 });
  }

  return NextResponse.json({ message: 'type은 module 또는 lesson이어야 합니다' }, { status: 400 });
}

export async function PUT(request: NextRequest) {
  const body = await request.json();

  // Reorder modules
  if (body.modules && Array.isArray(body.modules)) {
    for (const item of body.modules) {
      const idx = db.modules.findIndex((m) => m.id === item.id);
      if (idx !== -1) db.modules[idx].order = item.order;
    }
  }

  // Reorder lessons
  if (body.lessons && Array.isArray(body.lessons)) {
    for (const item of body.lessons) {
      const idx = db.lessons.findIndex((l) => l.id === item.id);
      if (idx !== -1) {
        db.lessons[idx].order = item.order;
        if (item.moduleId) db.lessons[idx].moduleId = item.moduleId;
      }
    }
  }

  return NextResponse.json({ data: { success: true } });
}
