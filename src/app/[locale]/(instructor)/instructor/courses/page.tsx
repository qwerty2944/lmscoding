'use client';

import { useTranslations } from 'next-intl';
import { useAuthStore } from '@/stores/auth-store';
import { useCourses, useDeleteCourse, useUpdateCourse } from '@/features/use-courses';
import { Link } from '@/i18n/routing';
import {
  Card, CardContent, Badge, Button, PageSpinner, EmptyState,
  Table, TableHeader, TableBody, TableRow, TableHead, TableCell,
  Dropdown, DropdownItem, DropdownSeparator,
} from '@/components/ui';
import { Plus, MoreHorizontal, Edit, BarChart3, BookOpen, Trash2, Eye, EyeOff } from 'lucide-react';
import { formatCurrency, formatDate } from '@/lib/utils';

const statusColors = { draft: 'secondary' as const, published: 'success' as const, archived: 'warning' as const };
const statusLabels = { draft: '초안', published: '게시됨', archived: '보관됨' };

export default function InstructorCoursesPage() {
  const t = useTranslations();
  const user = useAuthStore((s) => s.user);
  const { data, isLoading } = useCourses({ instructorId: user?.id, pageSize: 50 });
  const deleteCourse = useDeleteCourse();
  const updateCourse = useUpdateCourse();

  if (isLoading) return <PageSpinner />;

  const courses = data?.data || [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">{t('nav.courseManage')}</h1>
          <p className="mt-1 text-muted-foreground">강좌를 생성하고 관리하세요</p>
        </div>
        <Link href="/instructor/courses/new">
          <Button><Plus className="h-4 w-4" /> {t('course.createCourse')}</Button>
        </Link>
      </div>

      {courses.length > 0 ? (
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>강좌명</TableHead>
                  <TableHead>상태</TableHead>
                  <TableHead>수강생</TableHead>
                  <TableHead>가격</TableHead>
                  <TableHead>생성일</TableHead>
                  <TableHead className="w-12"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {courses.map((course) => (
                  <TableRow key={course.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium">{course.title}</p>
                        <p className="text-xs text-muted-foreground">{course.category} · {course.totalLessons} 레슨</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={statusColors[course.status]}>{statusLabels[course.status]}</Badge>
                    </TableCell>
                    <TableCell>{course.enrolledCount}명</TableCell>
                    <TableCell>{course.price === 0 ? '무료' : formatCurrency(course.price)}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{formatDate(course.createdAt)}</TableCell>
                    <TableCell>
                      <Dropdown
                        trigger={
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        }
                      >
                        <Link href={`/instructor/courses/${course.id}/edit`}>
                          <DropdownItem><Edit className="h-4 w-4" /> 수정</DropdownItem>
                        </Link>
                        <Link href={`/instructor/courses/${course.id}/curriculum`}>
                          <DropdownItem><BookOpen className="h-4 w-4" /> 커리큘럼</DropdownItem>
                        </Link>
                        <Link href={`/instructor/courses/${course.id}/analytics`}>
                          <DropdownItem><BarChart3 className="h-4 w-4" /> 분석</DropdownItem>
                        </Link>
                        <DropdownSeparator />
                        {course.status === 'draft' ? (
                          <DropdownItem onClick={() => updateCourse.mutate({ id: course.id, data: { status: 'published' } })}>
                            <Eye className="h-4 w-4" /> 게시
                          </DropdownItem>
                        ) : (
                          <DropdownItem onClick={() => updateCourse.mutate({ id: course.id, data: { status: 'draft' } })}>
                            <EyeOff className="h-4 w-4" /> 게시 취소
                          </DropdownItem>
                        )}
                        <DropdownItem destructive onClick={() => deleteCourse.mutate(course.id)}>
                          <Trash2 className="h-4 w-4" /> 삭제
                        </DropdownItem>
                      </Dropdown>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      ) : (
        <EmptyState
          icon={<BookOpen className="h-12 w-12" />}
          title="아직 강좌가 없습니다"
          description="첫 강좌를 만들어보세요"
          action={
            <Link href="/instructor/courses/new">
              <Button>{t('course.createCourse')}</Button>
            </Link>
          }
        />
      )}
    </div>
  );
}
