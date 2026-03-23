'use client';

import { useTranslations } from 'next-intl';
import { Card, CardContent, PageSpinner, EmptyState, Avatar, Badge, Progress } from '@/components/ui';
import { Users, BookOpen } from 'lucide-react';

// Mock student data for the instructor view
const mockStudents = [
  { id: 'user-1', name: '김학생', email: 'student@example.com', courseName: 'JavaScript 완벽 가이드', progress: 67, enrolledAt: '2024-02-01' },
  { id: 'user-4', name: '최학생', email: 'student2@example.com', courseName: 'JavaScript 완벽 가이드', progress: 33, enrolledAt: '2024-03-01' },
  { id: 'user-5', name: '정학생', email: 'student3@example.com', courseName: 'JavaScript 완벽 가이드', progress: 100, enrolledAt: '2024-04-01' },
  { id: 'user-1', name: '김학생', email: 'student@example.com', courseName: 'React 마스터클래스', progress: 50, enrolledAt: '2024-03-15' },
];

export default function InstructorStudentsPage() {
  const t = useTranslations();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">{t('nav.students')}</h1>
        <p className="mt-1 text-muted-foreground">수강생 현황을 확인하세요</p>
      </div>

      <div className="space-y-3">
        {mockStudents.map((student, idx) => (
          <Card key={`${student.id}-${idx}`}>
            <CardContent className="flex items-center gap-4 p-4">
              <Avatar name={student.name} />
              <div className="flex-1">
                <p className="font-medium text-foreground">{student.name}</p>
                <p className="text-xs text-muted-foreground">{student.email}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium">{student.courseName}</p>
                <div className="mt-1 w-32">
                  <Progress value={student.progress} showLabel size="sm" />
                </div>
              </div>
              <Badge variant={student.progress === 100 ? 'success' : 'secondary'}>
                {student.progress === 100 ? '완료' : '학습 중'}
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
