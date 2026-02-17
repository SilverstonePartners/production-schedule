import type { DealStatus } from '@/types';
import { cn } from '@/lib/utils';

const STATUS_STYLES: Record<DealStatus, string> = {
  Confirmed: 'bg-green-100 text-green-800 border-green-300',
  Probable: 'bg-yellow-100 text-yellow-800 border-yellow-300',
  Prospective: 'bg-gray-100 text-gray-700 border-gray-300',
};

interface DealStatusBadgeProps {
  status: DealStatus;
  className?: string;
}

export function DealStatusBadge({ status, className }: DealStatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium',
        STATUS_STYLES[status],
        className,
      )}
    >
      {status}
    </span>
  );
}
