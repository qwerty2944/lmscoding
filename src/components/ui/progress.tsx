import { cn } from '@/lib/utils';

interface ProgressProps {
  value: number;
  max?: number;
  className?: string;
  indicatorClassName?: string;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function Progress({
  value,
  max = 100,
  className,
  indicatorClassName,
  showLabel = false,
  size = 'md',
}: ProgressProps) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  return (
    <div className="flex items-center gap-2">
      <div
        className={cn(
          'relative w-full overflow-hidden rounded-full bg-secondary',
          {
            'h-1.5': size === 'sm',
            'h-2.5': size === 'md',
            'h-4': size === 'lg',
          },
          className
        )}
      >
        <div
          className={cn('h-full rounded-full bg-primary transition-all duration-500', indicatorClassName)}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showLabel && <span className="shrink-0 text-sm font-medium text-muted-foreground">{Math.round(percentage)}%</span>}
    </div>
  );
}
