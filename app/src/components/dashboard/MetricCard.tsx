import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

type Trend = 'up' | 'down' | 'neutral';

interface MetricCardProps {
  label: string;
  value: string;
  subtitle?: string;
  trend?: Trend;
  color?: 'blue' | 'green' | 'purple' | 'orange';
  className?: string;
}

const COLOR_STYLES: Record<string, string> = {
  blue: 'border-l-blue-500',
  green: 'border-l-green-500',
  purple: 'border-l-purple-500',
  orange: 'border-l-orange-500',
};

const TREND_ICON: Record<Trend, typeof TrendingUp> = {
  up: TrendingUp,
  down: TrendingDown,
  neutral: Minus,
};

const TREND_COLOR: Record<Trend, string> = {
  up: 'text-green-600',
  down: 'text-red-600',
  neutral: 'text-gray-400',
};

export function MetricCard({
  label,
  value,
  subtitle,
  trend,
  color = 'blue',
  className,
}: MetricCardProps) {
  const TrendIcon = trend ? TREND_ICON[trend] : null;

  return (
    <div
      className={cn(
        'rounded-lg border border-gray-200 bg-white p-5 shadow-sm border-l-4',
        COLOR_STYLES[color],
        className,
      )}
    >
      <div className="flex items-start justify-between">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-gray-500 truncate">{label}</p>
          <p className="mt-1 text-2xl font-bold text-gray-900">{value}</p>
          {subtitle && (
            <p className="mt-1 text-xs text-gray-400">{subtitle}</p>
          )}
        </div>
        {TrendIcon && trend && (
          <div className={cn('ml-3 flex-shrink-0', TREND_COLOR[trend])}>
            <TrendIcon className="h-5 w-5" />
          </div>
        )}
      </div>
    </div>
  );
}
