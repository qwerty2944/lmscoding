'use client';

import { useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { Link } from '@/i18n/routing';
import { useAuthStore } from '@/stores/auth-store';
import { useUIStore } from '@/stores/ui-store';
import { cn } from '@/lib/utils';
import { X, LayoutDashboard, BookOpen, GraduationCap, Code, Award, Megaphone, Users, Settings, BookPlus, UserCheck } from 'lucide-react';

export function MobileNav() {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const user = useAuthStore((s) => s.user);
  const { mobileNavOpen, setMobileNavOpen } = useUIStore();

  useEffect(() => {
    setMobileNavOpen(false);
  }, [pathname, setMobileNavOpen]);

  if (!mobileNavOpen) return null;

  const navItems = user?.role === 'admin'
    ? [
        { label: t('dashboard'), href: '/admin/dashboard', icon: LayoutDashboard },
        { label: t('users'), href: '/admin/users', icon: Users },
        { label: t('courses'), href: '/admin/courses', icon: BookOpen },
        { label: t('certificates'), href: '/admin/certificates', icon: Award },
        { label: t('settings'), href: '/admin/settings', icon: Settings },
      ]
    : user?.role === 'instructor'
      ? [
          { label: t('dashboard'), href: '/instructor/dashboard', icon: LayoutDashboard },
          { label: t('courseManage'), href: '/instructor/courses', icon: BookPlus },
          { label: t('students'), href: '/instructor/students', icon: UserCheck },
          { label: t('announcements'), href: '/instructor/announcements', icon: Megaphone },
        ]
      : [
          { label: t('dashboard'), href: '/dashboard', icon: LayoutDashboard },
          { label: t('courses'), href: '/courses', icon: BookOpen },
          { label: t('myLearning'), href: '/my-learning', icon: GraduationCap },
          { label: t('playground'), href: '/playground', icon: Code },
          { label: t('certificates'), href: '/certificates', icon: Award },
          { label: t('announcements'), href: '/announcements', icon: Megaphone },
        ];

  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setMobileNavOpen(false)} />
      <div className="fixed left-0 top-0 z-50 h-full w-72 bg-card shadow-xl lg:hidden">
        <div className="flex h-16 items-center justify-between border-b border-border px-4">
          <span className="text-lg font-bold text-foreground">메뉴</span>
          <button onClick={() => setMobileNavOpen(false)} className="rounded-lg p-2 hover:bg-muted">
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="p-3">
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
                    <item.icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </>
  );
}
