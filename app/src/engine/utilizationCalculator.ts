import type { Stage, ScheduleGrid, MonthKey } from '@/types';

export interface UtilizationResult {
  occupiedPhase1: number;
  availablePhase1: number;
  occupiedPhase2: number;
  availablePhase2: number;
  utilizationPhase1Pct: number;
  utilizationPhase2Pct: number;
  utilizationTotalPct: number;
}

/**
 * Determine if a stage is available in a given month.
 * Phase 2 stages become available based on their status field (e.g., "Online Jul" → 2026-07).
 */
export function isStageAvailable(stage: Stage, month: MonthKey, phase2OnlineMonth: MonthKey = '2026-07'): boolean {
  if (stage.campusPhase === 'Phase 1') return true;
  // Phase 2: available from the online date onward
  return month >= phase2OnlineMonth;
}

/**
 * Calculate utilization for a single month.
 */
export function computeMonthUtilization(
  stages: Stage[],
  grid: ScheduleGrid,
  month: MonthKey,
  phase2OnlineMonth: MonthKey = '2026-07'
): UtilizationResult {
  let occP1 = 0, availP1 = 0, occP2 = 0, availP2 = 0;

  for (const stage of stages) {
    const available = isStageAvailable(stage, month, phase2OnlineMonth);
    const occupied = available && grid[stage.stageId]?.[month] != null;

    if (stage.campusPhase === 'Phase 1') {
      availP1++;
      if (occupied) occP1++;
    } else if (available) {
      availP2++;
      if (occupied) occP2++;
    }
  }

  const totalAvail = availP1 + availP2;
  const totalOcc = occP1 + occP2;

  return {
    occupiedPhase1: occP1,
    availablePhase1: availP1,
    occupiedPhase2: occP2,
    availablePhase2: availP2,
    utilizationPhase1Pct: availP1 > 0 ? (occP1 / availP1) * 100 : 0,
    utilizationPhase2Pct: availP2 > 0 ? (occP2 / availP2) * 100 : 0,
    utilizationTotalPct: totalAvail > 0 ? (totalOcc / totalAvail) * 100 : 0,
  };
}
