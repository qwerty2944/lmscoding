'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { loginSchema, type LoginFormData } from '@/lib/validators';
import { useLogin } from '@/features/use-auth';
import { Button, Input } from '@/components/ui';
import { Link } from '@/i18n/routing';
import { Code } from 'lucide-react';

export function LoginForm() {
  const t = useTranslations();
  const login = useLogin();

  const { register, handleSubmit, formState: { errors }, setValue } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = (data: LoginFormData) => {
    login.mutate(data);
  };

  const quickLogin = (email: string) => {
    setValue('email', email);
    setValue('password', 'password');
    login.mutate({ email, password: 'password' });
  };

  return (
    <div className="mx-auto w-full max-w-md">
      <div className="mb-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
          <Code className="h-6 w-6 text-primary" />
        </div>
        <h1 className="mt-4 text-2xl font-bold text-foreground">{t('auth.loginTitle')}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{t('auth.loginDescription')}</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
        <Button type="submit" className="w-full" isLoading={login.isPending}>
          {t('auth.login')}
        </Button>
      </form>

      {/* Quick login buttons for demo */}
      <div className="mt-6 rounded-lg border border-border bg-muted/50 p-4">
        <p className="mb-3 text-center text-xs font-medium text-muted-foreground">빠른 로그인 (데모)</p>
        <div className="grid grid-cols-3 gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => quickLogin('student@example.com')}
            disabled={login.isPending}
          >
            학생
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => quickLogin('instructor@example.com')}
            disabled={login.isPending}
          >
            강사
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => quickLogin('admin@example.com')}
            disabled={login.isPending}
          >
            관리자
          </Button>
        </div>
      </div>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        {t('auth.noAccount')}{' '}
        <Link href="/register" className="font-medium text-primary hover:underline">
          {t('auth.register')}
        </Link>
      </p>
    </div>
  );
}
