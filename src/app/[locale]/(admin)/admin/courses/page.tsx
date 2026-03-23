'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useCourses, useUpdateCourse, useDeleteCourse } from '@/features/use-courses';
import {
  Card, CardContent, Badge, Button, SearchInput, Select, PageSpinner,
  Table, TableHeader, TableBody, TableRow, TableHead, TableCell,
  Pagination, Dropdown, DropdownItem, DropdownSeparator,
} from '@/components/ui';
import { MoreHorizontal, Eye, EyeOff, Trash2 } from 'lucide-react';
import { formatCurrency, formatDate } from '@/lib/utils';

const statusColors = { draft: 'secondary' as const, published: 'success' as const, archived: 'warning' as const };
const statusLabels = { draft: '초안', published: '게시됨', archived: '보관됨' };

export default function AdminCoursesPage() {
  const t = useTranslations();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [page, setPage] = useState(1);

  const { data, isLoading } = useCourses({ search: search || undefined, status: status !== 'all' ? status : undefined, page, pageSize: 10 });
  const updateCourse = useUpdateCourse();
  const deleteCourse = useDeleteCourse();

  if (isLoading) return <PageSpinner />;

  const courses = data?.data || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">{t('admin.courseManagement')}</h1>
        <p className="mt-1 text-muted-foreground">전체 강좌를 관리하세요</p>
      </div>

      <div className="flex gap-3">
        <SearchInput className="flex-1" placeholder="강좌 검색..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} onClear={() => setSearch('')} />
        <Select
          value={status}
          onChange={(e) => { setStatus(e.target.value); setPage(1); }}
          options={[
            { value: 'all', label: '전체 상태' },
            { value: 'published', label: '게시됨' },
            { value: 'draft', label: '초안' },
            { value: 'archived', label: '보관됨' },
          ]}
          className="w-36"
        />
      </div>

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
                      <p className="text-xs text-muted-foreground">{course.category} · {course.level}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={statusColors[course.status]}>{statusLabels[course.status]}</Badge>
                  </TableCell>
                  <TableCell>{course.enrolledCount}명</TableCell>
                  <TableCell>{course.price === 0 ? '무료' : formatCurrency(course.price)}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{formatDate(course.createdAt)}</TableCell>
                  <TableCell>
                    <Dropdown trigger={<Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>}>
                      {course.status === 'published' ? (
                        <DropdownItem onClick={() => updateCourse.mutate({ id: course.id, data: { status: 'draft' } })}>
                          <EyeOff className="h-4 w-4" /> 게시 취소
                        </DropdownItem>
                      ) : (
                        <DropdownItem onClick={() => updateCourse.mutate({ id: course.id, data: { status: 'published' } })}>
                          <Eye className="h-4 w-4" /> 게시
                        </DropdownItem>
                      )}
                      <DropdownSeparator />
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

      {data && data.totalPages > 1 && (
        <div className="flex justify-center">
          <Pagination page={page} totalPages={data.totalPages} onPageChange={setPage} />
        </div>
      )}
    </div>
  );
}
