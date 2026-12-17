import { cn } from '@/lib/utils';
import { formatCompact } from '@/lib/atlas-stats';

interface StatCardProps {
  value: number;
  suffix?: string;
  label: string;
  /** 'compact' abbreviates large numbers (2069740 -> "2.0M"). */
  format?: 'plain' | 'compact';
  className?: string;
}

export function StatCard({
  value,
  suffix = '',
  label,
  format = 'plain',
  className,
}: StatCardProps) {
  const display =
    format === 'compact' ? formatCompact(value) : value.toLocaleString('en-US');

  return (
    <div
      className={cn(
        'rounded-lg border border-slate-800 bg-slate-950/60 p-4 text-center',
        className
      )}
    >
      <div className="text-2xl font-bold text-emerald-400 md:text-3xl">
        {display}
        {suffix}
      </div>
      <div className="mt-1 text-sm text-slate-400">{label}</div>
    </div>
  );
}
