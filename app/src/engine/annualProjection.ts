import type { MonthlySummary, AnnualProjection } from '@/types';
import { GENERAL_ESCALATION, EQUIPMENT_ESCALATION } from '@/constants/escalation';
import { ANNUAL_LABOR_COST, ANNUAL_FMA_COST, REBATE_PCT_OF_GE } from '@/constants/costs';
import { SUBRENTAL_PCT } from '@/constants/rates';

/**
 * Compute a 15-year annual projection from Year 1 monthly summaries.
 */
export function computeAnnualProjection(
  year1Summaries: MonthlySummary[],
  years: number = 15
): AnnualProjection[] {
  // Sum Year 1 from monthly data
  const y1 = year1Summaries.reduce(
    (acc, m) => ({
      stageRev: acc.stageRev + m.stageRevenue,
      officeRev: acc.officeRev + m.officeRevenue,
      millRev: acc.millRev + m.millRevenue,
      geRev: acc.geRev + m.geGrossRevenue,
      ancRev: acc.ancRev + m.ancillaryRevenue,
      occP1: acc.occP1 + m.occupiedStagesPhase1,
      availP1: acc.availP1 + m.availableStagesPhase1,
      occP2: acc.occP2 + m.occupiedStagesPhase2,
      availP2: acc.availP2 + m.availableStagesPhase2,
    }),
    { stageRev: 0, officeRev: 0, millRev: 0, geRev: 0, ancRev: 0, occP1: 0, availP1: 0, occP2: 0, availP2: 0 }
  );

  const projections: AnnualProjection[] = [];

  for (let yr = 1; yr <= years; yr++) {
    const escRev = Math.pow(1 + GENERAL_ESCALATION, yr - 1);
    const escEquip = Math.pow(1 + EQUIPMENT_ESCALATION, yr - 1);

    // Revenue (escalated from Year 1)
    const stageRevenue = y1.stageRev * escRev;
    const officeRevenue = y1.officeRev * escRev;
    const millRevenue = y1.millRev * escRev;
    const geGrossRevenue = y1.geRev * escRev;
    const ancillaryRevenue = y1.ancRev * escRev;
    const totalSpaceRevenue = stageRevenue + officeRevenue + millRevenue;
    const totalRevenue = totalSpaceRevenue + geGrossRevenue + ancillaryRevenue;

    // Costs
    const laborCost = ANNUAL_LABOR_COST * escRev;
    const equipmentSubrental = geGrossRevenue * SUBRENTAL_PCT * (escEquip / escRev);
    const fmaFacilityCost = ANNUAL_FMA_COST * escRev;
    const rebateOther = geGrossRevenue * REBATE_PCT_OF_GE;
    const totalCosts = laborCost + equipmentSubrental + fmaFacilityCost + rebateOther;

    const grossOcf = totalRevenue - totalCosts;
    const ocfMarginPct = totalRevenue > 0 ? (grossOcf / totalRevenue) * 100 : 0;

    // Utilization stays constant for the simple escalation model
    const p1Util = y1.availP1 > 0 ? (y1.occP1 / y1.availP1) * 100 : 0;
    const p2Util = y1.availP2 > 0 ? (y1.occP2 / y1.availP2) * 100 : 0;
    const totalUtil = (y1.availP1 + y1.availP2) > 0
      ? ((y1.occP1 + y1.occP2) / (y1.availP1 + y1.availP2)) * 100
      : 0;

    projections.push({
      year: yr,
      escalationFactor: escRev,
      stageRevenue,
      officeRevenue,
      millRevenue,
      totalSpaceRevenue,
      geGrossRevenue,
      ancillaryRevenue,
      totalRevenue,
      laborCost,
      equipmentSubrental,
      fmaFacilityCost,
      rebateOther,
      totalCosts,
      grossOcf,
      ocfMarginPct,
      phase1UtilizationPct: p1Util,
      phase2UtilizationPct: p2Util,
      totalUtilizationPct: totalUtil,
    });
  }

  return projections;
}
