import { useMemo } from 'react';
import { useReferenceDataStore } from '@/stores/referenceDataStore';
import { useProductionStore } from '@/stores/productionStore';
import { monthRange, formatMonthCompact } from '@/lib/monthUtils';
import { GanttCell } from '@/components/schedule/GanttCell';
import type { Stage } from '@/types';

/** Default visible range */
const DEFAULT_START = '2026-01';
const DEFAULT_END = '2026-12';

interface StageGroup {
  label: string;
  stages: Stage[];
}

export function GanttGrid() {
  const stages = useReferenceDataStore((s) => s.stages);
  const productions = useProductionStore((s) => s.productions);
  const scheduleGrid = useProductionStore((s) => s.scheduleGrid);

  const months = useMemo(() => monthRange(DEFAULT_START, DEFAULT_END), []);

  /** Map productionId to production name for quick lookup */
  const productionNameMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const prod of productions) {
      map.set(prod.productionId, prod.name);
    }
    return map;
  }, [productions]);

  /** Group stages by campus phase, ordered by stageId */
  const stageGroups: StageGroup[] = useMemo(() => {
    const phase1 = stages
      .filter((s) => s.campusPhase === 'Phase 1')
      .sort((a, b) => a.stageId.localeCompare(b.stageId));
    const phase2 = stages
      .filter((s) => s.campusPhase === 'Phase 2')
      .sort((a, b) => a.stageId.localeCompare(b.stageId));
    return [
      { label: 'Phase 1', stages: phase1 },
      { label: 'Phase 2', stages: phase2 },
    ];
  }, [stages]);

  const colCount = months.length + 1; // +1 for the stage name column

  return (
    <div className="gantt-container border border-slate-200 rounded-lg bg-white">
      <div
        className="gantt-grid"
        style={{
          gridTemplateColumns: `160px repeat(${months.length}, minmax(90px, 1fr))`,
        }}
      >
        {/* Header row */}
        <div className="gantt-corner-cell h-10 flex items-center px-3 border-b border-r border-slate-200 font-semibold text-xs text-slate-500 uppercase tracking-wider">
          Stage
        </div>
        {months.map((month) => (
          <div
            key={`header-${month}`}
            className="gantt-header-cell h-10 flex items-center justify-center border-b border-r border-slate-200 text-xs font-semibold text-slate-600"
          >
            {formatMonthCompact(month)}
          </div>
        ))}

        {/* Stage groups and rows */}
        {stageGroups.map((group) => (
          <PhaseGroupRows
            key={group.label}
            group={group}
            months={months}
            colCount={colCount}
            scheduleGrid={scheduleGrid}
            productionNameMap={productionNameMap}
          />
        ))}
      </div>
    </div>
  );
}

interface PhaseGroupRowsProps {
  group: StageGroup;
  months: string[];
  colCount: number;
  scheduleGrid: ReturnType<typeof useProductionStore.getState>['scheduleGrid'];
  productionNameMap: Map<string, string>;
}

function PhaseGroupRows({
  group,
  months,
  colCount,
  scheduleGrid,
  productionNameMap,
}: PhaseGroupRowsProps) {
  return (
    <>
      {/* Group header spanning all columns */}
      <div
        className="gantt-phase-header col-span-full flex items-center px-3 h-8 bg-slate-100 border-b border-slate-200"
        style={{ gridColumn: `1 / ${colCount + 1}` }}
      >
        <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
          {group.label}
        </span>
        <span className="ml-2 text-xs text-slate-400">
          ({group.stages.length} stages)
        </span>
      </div>

      {/* Stage rows */}
      {group.stages.map((stage) => {
        const stageRow = scheduleGrid[stage.stageId] ?? {};
        return (
          <StageRow
            key={stage.stageId}
            stage={stage}
            months={months}
            stageRow={stageRow}
            productionNameMap={productionNameMap}
          />
        );
      })}
    </>
  );
}

interface StageRowProps {
  stage: Stage;
  months: string[];
  stageRow: Record<string, import('@/types').ScheduleCell | null>;
  productionNameMap: Map<string, string>;
}

function StageRow({ stage, months, stageRow, productionNameMap }: StageRowProps) {
  return (
    <>
      {/* Stage name cell */}
      <div className="gantt-stage-cell h-10 flex items-center px-3 border-b border-r border-slate-200">
        <div className="flex flex-col">
          <span className="text-xs font-semibold text-slate-800">
            {stage.stageId}
          </span>
          <span className="text-[10px] text-slate-400 leading-tight">
            {stage.sf.toLocaleString()} SF
          </span>
        </div>
      </div>

      {/* Month cells */}
      {months.map((month) => {
        const cell = stageRow[month] ?? null;
        const productionName = cell
          ? productionNameMap.get(cell.productionId) ?? null
          : null;
        return (
          <div key={`${stage.stageId}-${month}`} className="border-b border-r border-slate-100 p-0.5">
            <GanttCell
              stageId={stage.stageId}
              month={month}
              cell={cell}
              productionName={productionName}
            />
          </div>
        );
      })}
    </>
  );
}
