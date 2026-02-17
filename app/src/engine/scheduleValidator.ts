import type { Stage, ScheduleGrid, MonthKey } from '@/types';
import { isStageAvailable } from './utilizationCalculator';

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

/**
 * Validate that a stage can be assigned to a production in a given month.
 */
export function validateAssignment(
  grid: ScheduleGrid,
  stageId: string,
  month: MonthKey,
  productionId: string,
  stages: Stage[],
  phase2OnlineMonth: MonthKey = '2026-07'
): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  const stage = stages.find(s => s.stageId === stageId);

  if (!stage) {
    errors.push(`Stage ${stageId} not found in inventory`);
    return { valid: false, errors, warnings };
  }

  // Check availability
  if (!isStageAvailable(stage, month, phase2OnlineMonth)) {
    errors.push(`${stage.name} (Phase 2) is not available until ${phase2OnlineMonth}`);
  }

  // Check double-booking
  const existing = grid[stageId]?.[month];
  if (existing && existing.productionId !== productionId) {
    errors.push(`${stage.name} is already assigned to ${existing.productionId} in ${month}`);
  }

  return { valid: errors.length === 0, errors, warnings };
}
