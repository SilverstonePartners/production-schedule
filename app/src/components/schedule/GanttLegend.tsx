import type { PhaseCode } from '@/types';
import { cn } from '@/lib/utils';

const LEGEND_ITEMS: { code: PhaseCode; label: string; bg: string }[] = [
  { code: 'PR', label: 'Prep', bg: 'bg-blue-400' },
  { code: 'SH', label: 'Shoot', bg: 'bg-green-500' },
  { code: 'HL', label: 'Hold', bg: 'bg-yellow-400' },
  { code: 'ST', label: 'Strike', bg: 'bg-red-400' },
  { code: 'PO', label: 'Post', bg: 'bg-purple-300' },
];

export function GanttLegend() {
  return (
    <div className="flex items-center gap-4">
      {LEGEND_ITEMS.map(({ code, label, bg }) => (
        <div key={code} className="flex items-center gap-1.5">
          <div className={cn('w-3.5 h-3.5 rounded-sm', bg)} />
          <span className="text-xs text-slate-600 font-medium">
            {label} ({code})
          </span>
        </div>
      ))}
    </div>
  );
}
