'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useCourses } from '@/features/use-courses';
import { CourseCard } from '@/components/course/course-card';
import { SearchInput, Select, PageSpinner, EmptyState, Pagination } from '@/components/ui';
import { BookOpen } from 'lucide-react';

export default function CourseCatalog() {
  const t = useTranslations();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [level, setLevel] = useState('all');
  const [page, setPage] = useState(1);

  const { data, isLoading } = useCourses({
    search: search || undefined,
    category: category !== 'all' ? category : undefined,
    level: level !== 'all' ? level : undefined,
    status: 'published',
    page,
    pageSize: 9,
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">{t('course.catalog')}</h1>
        <p className="mt-1 text-muted-foreground">다양한 코딩 강좌를 둘러보세요</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <SearchInput
          className="flex-1"
          placeholder="강좌 검색..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          onClear={() => setSearch('')}
        />
        <Select
          value={category}
          onChange={(e) => { setCategory(e.target.value); setPage(1); }}
          options={[
            { value: 'all', label: '전체 카테고리' },
            { value: 'javascript', label: 'JavaScript' },
            { value: 'python', label: 'Python' },
            { value: 'react', label: 'React' },
            { value: 'nextjs', label: 'Next.js' },
            { value: 'typescript', label: 'TypeScript' },
            { value: 'nodejs', label: 'Node.js' },
          ]}
          className="w-full sm:w-48"
        />
        <Select
          value={level}
          onChange={(e) => { setLevel(e.target.value); setPage(1); }}
          options={[
            { value: 'all', label: '전체 난이도' },
            { value: 'beginner', label: '초급' },
            { value: 'intermediate', label: '중급' },
            { value: 'advanced', label: '고급' },
          ]}
          className="w-full sm:w-36"
        />
      </div>

      {isLoading && <PageSpinner />}

      {!isLoading && data && (
        <>
          {data.data.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {data.data.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={<BookOpen className="h-12 w-12" />}
              title={t('common.noResults')}
              description="검색 조건을 변경해보세요"
            />
          )}

          {data.totalPages > 1 && (
            <div className="flex justify-center">
              <Pagination page={page} totalPages={data.totalPages} onPageChange={setPage} />
            </div>
          )}
        </>
      )}
    </div>
  );
}
