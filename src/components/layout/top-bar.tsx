'use client';

import { useTranslations } from 'next-intl';
import { useAuthStore } from '@/stores/auth-store';
import { useUIStore } from '@/stores/ui-store';
import { useLogout } from '@/features/use-auth';
import { Link } from '@/i18n/routing';
import {
  Avatar, Button, Dropdown, DropdownItem, DropdownSeparator,
} from '@/components/ui';
import { Code, Sun, Moon, Menu, User, LogOut, Monitor } from 'lucide-react';

export function TopBar() {
  const t = useTranslations();
  const user = useAuthStore((s) => s.user);
  const { theme, setTheme, setMobileNavOpen } = useUIStore();
  const logout = useLogout();

  const themeIcon = theme === 'dark' ? Moon : theme === 'light' ? Sun : Monitor;
  const ThemeIcon = themeIcon;

  return (
    <header className="fixed left-0 right-0 top-0 z-40 flex h-16 items-center border-b border-border bg-card/95 px-4 backdrop-blur">
      <div className="flex flex-1 items-center gap-3">
        <button
          onClick={() => setMobileNavOpen(true)}
          className="rounded-lg p-2 text-muted-foreground hover:bg-muted lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
        <Link href="/" className="flex items-center gap-2">
          <Code className="h-6 w-6 text-primary" />
          <span className="text-lg font-bold text-foreground">{t('common.appName')}</span>
        </Link>
      </div>

      <div className="flex items-center gap-2">
        {/* Theme toggle */}
        <Dropdown
          trigger={
            <Button variant="ghost" size="icon">
              <ThemeIcon className="h-5 w-5" />
            </Button>
          }
        >
          <DropdownItem onClick={() => setTheme('light')}>
            <Sun className="h-4 w-4" /> 라이트
          </DropdownItem>
          <DropdownItem onClick={() => setTheme('dark')}>
            <Moon className="h-4 w-4" /> 다크
          </DropdownItem>
          <DropdownItem onClick={() => setTheme('system')}>
            <Monitor className="h-4 w-4" /> 시스템
          </DropdownItem>
        </Dropdown>

        {/* User menu */}
        {user && (
          <Dropdown
            trigger={
              <button className="flex items-center gap-2 rounded-lg p-1.5 hover:bg-muted">
                <Avatar name={user.name} size="sm" />
                <span className="hidden text-sm font-medium text-foreground md:block">{user.name}</span>
              </button>
            }
          >
            <div className="px-3 py-2">
              <p className="text-sm font-medium text-foreground">{user.name}</p>
              <p className="text-xs text-muted-foreground">{user.email}</p>
            </div>
            <DropdownSeparator />
            <DropdownItem>
              <User className="h-4 w-4" /> {t('nav.profile')}
            </DropdownItem>
            <DropdownSeparator />
            <DropdownItem destructive onClick={() => logout.mutate()}>
              <LogOut className="h-4 w-4" /> {t('auth.logout')}
            </DropdownItem>
          </Dropdown>
        )}
      </div>
    </header>
  );
}
