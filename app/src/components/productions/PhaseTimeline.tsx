import type { ProductionPhase, PhaseCode } from '@/types';
import { PHASE_COLORS } from '@/constants/colors';
import { PHASE_NAMES } from '@/constants/phaseFactors';
import { formatMonthCompact, monthsBetween } from '@/lib/monthUtils';
import { cn } from '@/lib/utils';

interface PhaseTimelineProps {
  phases: ProductionPhase[];
  className?: string;
}

export function PhaseTimeline({ phases, className }: PhaseTimelineProps) {
  if (phases.length === 0) {
    return <span className="text-xs text-gray-400 italic">No phases</span>;
  }

  const sorted = [...phases].sort((a, b) => a.startMonth.localeCompare(b.startMonth));

  const totalMonths = sorted.reduce((sum, p) => sum + monthsBetween(p.startMonth, p.endMonth), 0);

  return (
    <div className={cn('flex items-stretch gap-0.5 min-w-[200px] h-8', className)}>
      {sorted.map((phase) => {
        const duration = monthsBetween(phase.startMonth, phase.endMonth);
        const widthPct = (duration / totalMonths) * 100;
        const colors = PHASE_COLORS[phase.phaseCode as PhaseCode];
        const label = formatMonthCompact(phase.startMonth);

        return (
          <div
            key={`${phase.phaseCode}-${phase.startMonth}`}
            className={cn(
              'relative flex flex-col items-center justify-center rounded-sm overflow-hidden border',
              colors.bg,
              colors.border,
            )}
            style={{ width: `${widthPct}%`, minWidth: '24px' }}
            title={`${PHASE_NAMES[phase.phaseCode as PhaseCode]}: ${formatMonthCompact(phase.startMonth)} - ${formatMonthCompact(phase.endMonth)} (${duration}mo)`}
          >
            <span className={cn('text-[10px] font-semibold leading-none', colors.text)}>
              {phase.phaseCode}
            </span>
            <span className={cn('text-[8px] leading-none mt-0.5', colors.text)}>
              {label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
