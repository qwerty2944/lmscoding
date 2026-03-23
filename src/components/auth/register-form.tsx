'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { registerSchema, type RegisterFormData } from '@/lib/validators';
import { useRegister } from '@/features/use-auth';
import { Button, Input, Select } from '@/components/ui';
import { Link } from '@/i18n/routing';
import { Code } from 'lucide-react';

export function RegisterForm() {
  const t = useTranslations();
  const registerMutation = useRegister();

  const { register, handleSubmit, formState: { errors } } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: '', email: '', password: '', confirmPassword: '', role: 'student' },
  });

  const onSubmit = (data: RegisterFormData) => {
    registerMutation.mutate({
      name: data.name,
      email: data.email,
      password: data.password,
      role: data.role,
    });
  };

  return (
    <div className="mx-auto w-full max-w-md">
      <div className="mb-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
          <Code className="h-6 w-6 text-primary" />
        </div>
        <h1 className="mt-4 text-2xl font-bold text-foreground">{t('auth.registerTitle')}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{t('auth.registerDescription')}</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          id="name"
          label={t('auth.name')}
          placeholder="홍길동"
          error={errors.name?.message}
          {...register('name')}
        />
        <Input
          id="email"
          label={t('auth.email')}
          type="email"
          placeholder="email@example.com"
          error={errors.email?.message}
          {...register('email')}
        />
        <Input
          id="password"
          label={t('auth.password')}
          type="password"
          placeholder="••••••••"
          error={errors.password?.message}
          {...register('password')}
        />
        <Input
          id="confirmPassword"
          label={t('auth.confirmPassword')}
          type="password"
          placeholder="••••••••"
          error={errors.confirmPassword?.message}
          {...register('confirmPassword')}
        />
        <Select
          id="role"
          label={t('auth.role')}
          options={[
            { value: 'student', label: '학생' },
            { value: 'instructor', label: '강사' },
            { value: 'admin', label: '관리자' },
          ]}
          error={errors.role?.message}
          {...register('role')}
        />
        <Button type="submit" className="w-full" isLoading={registerMutation.isPending}>
          {t('auth.register')}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        {t('auth.hasAccount')}{' '}
        <Link href="/login" className="font-medium text-primary hover:underline">
          {t('auth.login')}
        </Link>
      </p>
    </div>
  );
}
