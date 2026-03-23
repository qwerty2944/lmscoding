'use client';

import { useState, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface TooltipProps {
  content: string;
  children: ReactNode;
  side?: 'top' | 'bottom' | 'left' | 'right';
}

export function Tooltip({ content, children, side = 'top' }: TooltipProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative inline-flex" onMouseEnter={() => setVisible(true)} onMouseLeave={() => setVisible(false)}>
      {children}
      {visible && (
        <div
          className={cn(
            'absolute z-50 whitespace-nowrap rounded-md bg-foreground px-2 py-1 text-xs text-background shadow-md animate-in fade-in',
            {
              'bottom-full left-1/2 mb-2 -translate-x-1/2': side === 'top',
              'top-full left-1/2 mt-2 -translate-x-1/2': side === 'bottom',
              'right-full top-1/2 mr-2 -translate-y-1/2': side === 'left',
              'left-full top-1/2 ml-2 -translate-y-1/2': side === 'right',
            }
          )}
        >
          {content}
        </div>
      )}
    </div>
  );
}
