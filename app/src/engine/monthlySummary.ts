import type {
  Stage, Production, ProductionPhase, ScheduleGrid,
  MonthlySummary, MonthKey
} from '@/types';
import { OFFICE_RATE_SF_MONTH, MILL_RATE_SF_MONTH } from '@/constants/rates';
import { calcStageRevenue, calcGERevenue, calcAncillaryRevenue, calcOfficeRevenue, calcMillRevenue } from './revenueCalculator';
import { computeMonthUtilization } from './utilizationCalculator';
import { monthRange } from '@/lib/monthUtils';

/**
 * Compute the monthly summary for all months in the given range.
 */
export function computeMonthlySummaries(
  stages: Stage[],
  productions: Production[],
  phases: ProductionPhase[],
  grid: ScheduleGrid,
  startMonth: MonthKey,
  endMonth: MonthKey,
  phase2OnlineMonth: MonthKey = '2026-07'
): MonthlySummary[] {
  const months = monthRange(startMonth, endMonth);
  return months.map(month => computeSingleMonth(stages, productions, phases, grid, month, phase2OnlineMonth));
}

function computeSingleMonth(
  stages: Stage[],
  productions: Production[],
  phases: ProductionPhase[],
  grid: ScheduleGrid,
  month: MonthKey,
  phase2OnlineMonth: MonthKey
): MonthlySummary {
  // Utilization
  const util = computeMonthUtilization(stages, grid, month, phase2OnlineMonth);

  // Stage revenue: iterate all stages
  let stageRevenue = 0;
  const activeProductionIds = new Set<string>();

  for (const stage of stages) {
    const cell = grid[stage.stageId]?.[month];
    if (cell) {
      stageRevenue += calcStageRevenue(stage.sf, stage.rateSfMonth, cell.phaseCode);
      activeProductionIds.add(cell.productionId);
    }
  }

  // For productions in post-production (no stage), still add their office revenue
  for (const phase of phases) {
    if (phase.phaseCode === 'PO' && month >= phase.startMonth && month <= phase.endMonth) {
      activeProductionIds.add(phase.productionId);
    }
  }

  // Office, mill, G&E, and ancillary revenue per production
  let officeRevenue = 0;
  let millRevenue = 0;
  let geGrossRevenue = 0;
  let ancillaryRevenue = 0;

  for (const prodId of activeProductionIds) {
    const prod = productions.find(p => p.productionId === prodId);
    if (!prod) continue;

    // Find which phase this production is in during this month
    const activePhase = phases.find(
      p => p.productionId === prodId && month >= p.startMonth && month <= p.endMonth
    );
    if (!activePhase) continue;

    const phaseCode = activePhase.phaseCode;

    officeRevenue += calcOfficeRevenue(activePhase.officeSf, OFFICE_RATE_SF_MONTH, phaseCode);
    millRevenue += calcMillRevenue(activePhase.millSf, MILL_RATE_SF_MONTH, phaseCode);

    const ge = calcGERevenue(prod.geRevPerShootWeek, phaseCode);
    geGrossRevenue += ge.gross;

    // Ancillary: use a production-level monthly estimate
    // Derive from production type or use the ancillary pct approach
    ancillaryRevenue += calcAncillaryRevenue(
      getAncillaryBaseRate(prod),
      phaseCode
    );
  }

  const totalSpaceRevenue = stageRevenue + officeRevenue + millRevenue;
  const totalRevenue = totalSpaceRevenue + geGrossRevenue + ancillaryRevenue;

  return {
    month,
    occupiedStagesPhase1: util.occupiedPhase1,
    availableStagesPhase1: util.availablePhase1,
    occupiedStagesPhase2: util.occupiedPhase2,
    availableStagesPhase2: util.availablePhase2,
    utilizationPhase1Pct: util.utilizationPhase1Pct,
    utilizationPhase2Pct: util.utilizationPhase2Pct,
    utilizationTotalPct: util.utilizationTotalPct,
    stageRevenue,
    officeRevenue,
    millRevenue,
    totalSpaceRevenue,
    geGrossRevenue,
    ancillaryRevenue,
    totalRevenue,
  };
}

/**
 * Estimate ancillary base rate (shoot month) from production characteristics.
 * This is a simplified approach; the detailed per-service calculation
 * is in the ancillary revenue CSV but for real-time computation we use
 * a per-production monthly estimate.
 */
function getAncillaryBaseRate(prod: Production): number {
  // Map budget tier / type to an estimated ancillary rate per shoot month
  // These align with the sample data in 10_ancillary_revenue.csv
  const stageCount = prod.stagesAssigned.length;
  const basePerStage = prod.budgetTier === 'Large' ? 22000
    : prod.budgetTier === 'Medium' ? 18000
    : 13000;
  return stageCount * basePerStage;
}
