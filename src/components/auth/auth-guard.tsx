'use client';

import { useEffect, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/auth-store';
import { PageSpinner } from '@/components/ui';
import type { UserRole } from '@/types';

interface AuthGuardProps {
  children: ReactNode;
  allowedRoles?: UserRole[];
}

export function AuthGuard({ children, allowedRoles }: AuthGuardProps) {
  const { isAuthenticated, user } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/ko/login');
      return;
    }

    if (allowedRoles && user && !allowedRoles.includes(user.role)) {
      // Redirect to appropriate dashboard
      switch (user.role) {
        case 'student':
          router.push('/ko/dashboard');
          break;
        case 'instructor':
          router.push('/ko/instructor/dashboard');
          break;
        case 'admin':
          router.push('/ko/admin/dashboard');
          break;
      }
    }
  }, [isAuthenticated, user, allowedRoles, router]);

  if (!isAuthenticated || !user) {
    return <PageSpinner />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <PageSpinner />;
  }

  return <>{children}</>;
}
