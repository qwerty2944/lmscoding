'use client';

import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { courseSchema, type CourseFormData } from '@/lib/validators';
import { useCreateCourse } from '@/features/use-courses';
import { Card, CardHeader, CardTitle, CardContent, Button, Input, Textarea, Select } from '@/components/ui';

export default function NewCoursePage() {
  const t = useTranslations();
  const router = useRouter();
  const createCourse = useCreateCourse();

  const { register, handleSubmit, formState: { errors } } = useForm<CourseFormData>({
    resolver: zodResolver(courseSchema),
    defaultValues: {
      title: '',
      description: '',
      shortDescription: '',
      category: 'javascript',
      level: 'beginner',
      price: 0,
    },
  });

  const onSubmit = (data: CourseFormData) => {
    createCourse.mutate(
      {
        title: data.title,
        description: data.description,
        shortDescription: data.shortDescription,
        category: data.category as 'javascript',
        level: data.level,
        price: data.price,
        tags: data.tags?.split(',').map((t) => t.trim()).filter(Boolean) || [],
      },
      {
        onSuccess: () => router.push('/ko/instructor/courses'),
      }
    );
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <Button variant="ghost" onClick={() => router.back()}>&larr; {t('common.back')}</Button>
        <h1 className="mt-2 text-2xl font-bold text-foreground">{t('course.createCourse')}</h1>
      </div>

      <Card>
        <CardContent className="p-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input
              id="title"
              label={t('course.title')}
              placeholder="예: JavaScript 완벽 가이드"
              error={errors.title?.message}
              {...register('title')}
            />
            <Textarea
              id="shortDescription"
              label={t('course.shortDescription')}
              placeholder="강좌를 한 줄로 소개하세요"
              error={errors.shortDescription?.message}
              {...register('shortDescription')}
            />
            <Textarea
              id="description"
              label={t('course.description')}
              placeholder="강좌에 대한 자세한 설명을 작성하세요"
              error={errors.description?.message}
              className="min-h-[120px]"
              {...register('description')}
            />
            <div className="grid grid-cols-2 gap-4">
              <Select
                id="category"
                label={t('course.category')}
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
                error={errors.category?.message}
                {...register('category')}
              />
              <Select
                id="level"
                label={t('course.level')}
                options={[
                  { value: 'beginner', label: '초급' },
                  { value: 'intermediate', label: '중급' },
                  { value: 'advanced', label: '고급' },
                ]}
                error={errors.level?.message}
                {...register('level')}
              />
            </div>
            <Input
              id="price"
              label={`${t('course.price')} (원)`}
              type="number"
              placeholder="0"
              error={errors.price?.message}
              {...register('price', { valueAsNumber: true })}
            />
            <Input
              id="tags"
              label={t('course.tags')}
              placeholder="태그를 쉼표로 구분 (예: javascript, es6, 기초)"
              {...register('tags')}
            />
            <div className="flex gap-3 pt-4">
              <Button type="button" variant="outline" onClick={() => router.back()}>
                {t('common.cancel')}
              </Button>
              <Button type="submit" isLoading={createCourse.isPending}>
                {t('common.create')}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
