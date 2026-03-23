'use client';

import { Link } from '@/i18n/routing';
import { Card, Badge, Progress } from '@/components/ui';
import { Clock, Users, Star, BookOpen } from 'lucide-react';
import { formatDuration, formatCurrency } from '@/lib/utils';
import type { Course } from '@/types';

interface CourseCardProps {
  course: Course;
  progress?: number;
  showProgress?: boolean;
  href?: string;
}

const levelColors = {
  beginner: 'success' as const,
  intermediate: 'warning' as const,
  advanced: 'danger' as const,
};

const levelLabels = {
  beginner: '초급',
  intermediate: '중급',
  advanced: '고급',
};

export function CourseCard({ course, progress, showProgress, href }: CourseCardProps) {
  const linkHref = href || `/courses/${course.id}`;

  return (
    <Link href={linkHref}>
      <Card className="group h-full overflow-hidden transition-shadow hover:shadow-lg">
        <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary/5 p-6">
          <div className="flex h-full flex-col justify-between">
            <div className="flex gap-2">
              <Badge variant={levelColors[course.level]}>{levelLabels[course.level]}</Badge>
              <Badge variant="secondary">{course.category}</Badge>
            </div>
            <BookOpen className="h-10 w-10 text-primary/40" />
          </div>
        </div>
        <div className="p-4">
          <h3 className="line-clamp-1 text-base font-semibold text-foreground group-hover:text-primary">
            {course.title}
          </h3>
          <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
            {course.shortDescription}
          </p>

          <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {formatDuration(course.duration)}
            </span>
            <span className="flex items-center gap-1">
              <BookOpen className="h-3.5 w-3.5" />
              {course.totalLessons}개 레슨
            </span>
            <span className="flex items-center gap-1">
              <Users className="h-3.5 w-3.5" />
              {course.enrolledCount}
            </span>
          </div>

          {course.rating > 0 && (
            <div className="mt-2 flex items-center gap-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium">{course.rating}</span>
            </div>
          )}

          {showProgress && progress !== undefined ? (
            <div className="mt-3">
              <Progress value={progress} showLabel size="sm" />
            </div>
          ) : (
            <div className="mt-3">
              <span className="text-sm font-bold text-primary">
                {course.price === 0 ? '무료' : formatCurrency(course.price)}
              </span>
            </div>
          )}
        </div>
      </Card>
    </Link>
  );
}
