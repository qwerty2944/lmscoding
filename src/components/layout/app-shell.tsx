'use client';

import type { ReactNode } from 'react';
import { TopBar } from './top-bar';
import { SidebarNav } from './sidebar-nav';
import { MobileNav } from './mobile-nav';
import { useUIStore } from '@/stores/ui-store';
import { cn } from '@/lib/utils';

export function AppShell({ children }: { children: ReactNode }) {
  const sidebarCollapsed = useUIStore((s) => s.sidebarCollapsed);

  return (
    <div className="min-h-screen bg-background">
      <TopBar />
      <div className="hidden lg:block">
        <SidebarNav />
      </div>
      <MobileNav />
      <main
        className={cn(
          'pt-16 transition-all duration-300',
          'lg:ml-64',
          sidebarCollapsed && 'lg:ml-16'
        )}
      >
        <div className="p-4 sm:p-6 lg:p-8">{children}</div>
      </main>
    </div>
  );
}
