'use client';

import { AuthGuard } from '@/components/auth/auth-guard';
import { AppShell } from '@/components/layout/app-shell';

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard allowedRoles={['student']}>
      <AppShell>{children}</AppShell>
    </AuthGuard>
  );
}
