'use client';

import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { Link } from '@/i18n/routing';
import { useAuthStore } from '@/stores/auth-store';
import { useUIStore } from '@/stores/ui-store';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard, BookOpen, GraduationCap, Code, Award,
  Megaphone, Users, Settings, BarChart3, PanelLeftClose, PanelLeft,
  BookPlus, UserCheck,
} from 'lucide-react';

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
}

export function SidebarNav() {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const user = useAuthStore((s) => s.user);
  const { sidebarCollapsed, toggleSidebarCollapsed } = useUIStore();

  const studentNav: NavItem[] = [
    { label: t('dashboard'), href: '/dashboard', icon: LayoutDashboard },
    { label: t('courses'), href: '/courses', icon: BookOpen },
    { label: t('myLearning'), href: '/my-learning', icon: GraduationCap },
    { label: t('playground'), href: '/playground', icon: Code },
    { label: t('certificates'), href: '/certificates', icon: Award },
    { label: t('announcements'), href: '/announcements', icon: Megaphone },
  ];

  const instructorNav: NavItem[] = [
    { label: t('dashboard'), href: '/instructor/dashboard', icon: LayoutDashboard },
    { label: t('courseManage'), href: '/instructor/courses', icon: BookPlus },
    { label: t('students'), href: '/instructor/students', icon: UserCheck },
    { label: t('announcements'), href: '/instructor/announcements', icon: Megaphone },
  ];

  const adminNav: NavItem[] = [
    { label: t('dashboard'), href: '/admin/dashboard', icon: LayoutDashboard },
    { label: t('users'), href: '/admin/users', icon: Users },
    { label: t('courses'), href: '/admin/courses', icon: BookOpen },
    { label: t('certificates'), href: '/admin/certificates', icon: Award },
    { label: t('settings'), href: '/admin/settings', icon: Settings },
  ];

  const navItems = user?.role === 'admin'
    ? adminNav
    : user?.role === 'instructor'
      ? instructorNav
      : studentNav;

  return (
    <aside
      className={cn(
        'fixed left-0 top-16 z-30 flex h-[calc(100vh-4rem)] flex-col border-r border-border bg-card transition-all duration-300',
        sidebarCollapsed ? 'w-16' : 'w-64'
      )}
    >
      <nav className="flex-1 overflow-y-auto p-3">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const isActive = pathname.includes(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary/10 text-primary'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  )}
                >
                  <item.icon className="h-5 w-5 shrink-0" />
                  {!sidebarCollapsed && <span>{item.label}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-border p-3">
        <button
          onClick={toggleSidebarCollapsed}
          className="flex w-full items-center justify-center rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          {sidebarCollapsed ? <PanelLeft className="h-5 w-5" /> : <PanelLeftClose className="h-5 w-5" />}
        </button>
      </div>
    </aside>
  );
}
