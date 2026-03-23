'use client';

import { use } from 'react';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { courseSchema, type CourseFormData } from '@/lib/validators';
import { useCourse, useUpdateCourse } from '@/features/use-courses';
import {
  Card, CardContent, Tabs, TabsList, TabsTrigger, TabsContent,
  Button, Input, Textarea, Select, PageSpinner, Badge,
} from '@/components/ui';
import { Link } from '@/i18n/routing';

export default function EditCoursePage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = use(params);
  const t = useTranslations();
  const router = useRouter();
  const { data, isLoading } = useCourse(courseId);
  const updateCourse = useUpdateCourse();

  const course = data?.data;

  const { register, handleSubmit, formState: { errors } } = useForm<CourseFormData>({
    resolver: zodResolver(courseSchema),
    values: course ? {
      title: course.title,
      description: course.description,
      shortDescription: course.shortDescription,
      category: course.category,
      level: course.level,
      price: course.price,
      tags: course.tags?.join(', '),
    } : undefined,
  });

  const onSubmit = (data: CourseFormData) => {
    updateCourse.mutate({
      id: courseId,
      data: {
        title: data.title,
        description: data.description,
        shortDescription: data.shortDescription,
        category: data.category as 'javascript',
        level: data.level,
        price: data.price,
        tags: data.tags?.split(',').map((t) => t.trim()).filter(Boolean) || [],
      },
    });
  };

  if (isLoading) return <PageSpinner />;
  if (!course) return <div>강좌를 찾을 수 없습니다</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Button variant="ghost" onClick={() => router.back()}>&larr; {t('common.back')}</Button>
          <h1 className="mt-2 text-2xl font-bold text-foreground">{t('course.editCourse')}</h1>
        </div>
        <div className="flex gap-2">
          <Link href={`/instructor/courses/${courseId}/curriculum`}>
            <Button variant="outline">커리큘럼</Button>
          </Link>
          <Link href={`/instructor/courses/${courseId}/quizzes`}>
            <Button variant="outline">퀴즈</Button>
          </Link>
          <Link href={`/instructor/courses/${courseId}/analytics`}>
            <Button variant="outline">분석</Button>
          </Link>
        </div>
      </div>

      <Card>
        <CardContent className="p-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input id="title" label={t('course.title')} error={errors.title?.message} {...register('title')} />
            <Textarea id="shortDescription" label={t('course.shortDescription')} error={errors.shortDescription?.message} {...register('shortDescription')} />
            <Textarea id="description" label={t('course.description')} error={errors.description?.message} className="min-h-[120px]" {...register('description')} />
            <div className="grid grid-cols-2 gap-4">
              <Select
                id="category" label={t('course.category')}
                options={[
                  { value: 'javascript', label: 'JavaScript' },
                  { value: 'python', label: 'Python' },
                  { value: 'react', label: 'React' },
                  { value: 'nextjs', label: 'Next.js' },
                  { value: 'typescript', label: 'TypeScript' },
                  { value: 'nodejs', label: 'Node.js' },
                  { value: 'database', label: 'Database' },
                  { value: 'devops', label: 'DevOps' },
                  { value: 'other', label: '기타' },
                ]}
                {...register('category')}
              />
              <Select
                id="level" label={t('course.level')}
                options={[
                  { value: 'beginner', label: '초급' },
                  { value: 'intermediate', label: '중급' },
                  { value: 'advanced', label: '고급' },
                ]}
                {...register('level')}
              />
            </div>
            <Input id="price" label={`${t('course.price')} (원)`} type="number" {...register('price', { valueAsNumber: true })} />
            <Input id="tags" label={t('course.tags')} {...register('tags')} />
            <div className="flex gap-3 pt-4">
              <Button type="button" variant="outline" onClick={() => router.back()}>{t('common.cancel')}</Button>
              <Button type="submit" isLoading={updateCourse.isPending}>{t('common.save')}</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
