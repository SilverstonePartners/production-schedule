import { useState, useRef } from 'react';
import type { ScheduleCell, PhaseCode } from '@/types';
import { cn } from '@/lib/utils';

const PHASE_BG: Record<PhaseCode, string> = {
  PR: 'bg-blue-400',
  SH: 'bg-green-500',
  HL: 'bg-yellow-400',
  ST: 'bg-red-400',
  PO: 'bg-purple-300',
};

const PHASE_TEXT: Record<PhaseCode, string> = {
  PR: 'text-blue-950',
  SH: 'text-green-950',
  HL: 'text-yellow-950',
  ST: 'text-red-950',
  PO: 'text-purple-950',
};

const PHASE_LABEL: Record<PhaseCode, string> = {
  PR: 'Prep',
  SH: 'Shoot',
  HL: 'Hold',
  ST: 'Strike',
  PO: 'Post',
};

interface GanttCellProps {
  stageId: string;
  month: string;
  cell: ScheduleCell | null;
  productionName: string | null;
}

export function GanttCell({ stageId, month, cell, productionName }: GanttCellProps) {
  const [showTooltip, setShowTooltip] = useState(false);
  const cellRef = useRef<HTMLDivElement>(null);

  if (!cell) {
    return (
      <div className="h-10 bg-slate-50 border border-slate-200 rounded-sm" />
    );
  }

  const abbreviation = productionName
    ? productionName.length > 8
      ? productionName.slice(0, 8)
      : productionName
    : cell.productionId;

  return (
    <div
      ref={cellRef}
      className={cn(
        'relative h-10 border rounded-sm flex items-center justify-center cursor-pointer transition-opacity',
        PHASE_BG[cell.phaseCode],
        'border-white/30',
        'hover:opacity-80'
      )}
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      <span
        className={cn(
          'text-[10px] font-semibold leading-tight truncate px-1',
          PHASE_TEXT[cell.phaseCode]
        )}
      >
        {abbreviation}
      </span>

      {/* Tooltip */}
      {showTooltip && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-50 pointer-events-none">
          <div className="bg-slate-900 text-white text-xs rounded-lg px-3 py-2 shadow-lg whitespace-nowrap">
            <div className="font-semibold">{productionName ?? cell.productionId}</div>
            <div className="text-slate-300 mt-0.5">
              {PHASE_LABEL[cell.phaseCode]} ({cell.phaseCode})
            </div>
            <div className="text-slate-400 mt-0.5">
              {stageId} &middot; {month}
            </div>
            {/* Arrow */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900" />
          </div>
        </div>
      )}
    </div>
  );
}
