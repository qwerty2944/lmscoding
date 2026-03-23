'use client';

import { AuthGuard } from '@/components/auth/auth-guard';
import { AppShell } from '@/components/layout/app-shell';

export default function InstructorLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard allowedRoles={['instructor']}>
      <AppShell>{children}</AppShell>
    </AuthGuard>
  );
}
