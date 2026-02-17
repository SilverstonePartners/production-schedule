import type { Production, ProductionType, ProductionPhase, PhaseCode } from '@/types';
import { addMonths } from '@/lib/monthUtils';

/**
 * Given a Production and its ProductionType template, generate the phase timeline.
 * Returns an array of ProductionPhase objects in chronological order.
 */
export function generatePhases(
  production: Production,
  template: ProductionType
): ProductionPhase[] {
  const phases: ProductionPhase[] = [];
  let cursor = production.campusStartMonth;

  // Pre-Production
  if (template.prepMonths > 0) {
    const endMonth = addMonths(cursor, Math.ceil(template.prepMonths) - 1);
    phases.push({
      productionId: production.productionId,
      name: production.name,
      phase: 'Pre-Production',
      phaseCode: 'PR',
      startMonth: cursor,
      endMonth,
      durationMonths: Math.ceil(template.prepMonths),
      stagesNeeded: production.stagesAssigned.length,
      officeSf: production.officeSf,
      millSf: production.millSf,
      gePctOfPeak: 10,
      ancillaryPctOfPeak: 40,
    });
    cursor = addMonths(endMonth, 1);
  }

  // Shoot
  if (template.shootMonths > 0) {
    const endMonth = addMonths(cursor, Math.ceil(template.shootMonths) - 1);
    phases.push({
      productionId: production.productionId,
      name: production.name,
      phase: 'Shoot',
      phaseCode: 'SH',
      startMonth: cursor,
      endMonth,
      durationMonths: Math.ceil(template.shootMonths),
      stagesNeeded: production.stagesAssigned.length,
      officeSf: production.officeSf,
      millSf: production.millSf,
      gePctOfPeak: 100,
      ancillaryPctOfPeak: 100,
    });
    cursor = addMonths(endMonth, 1);
  }

  // Hold/Hiatus
  if (template.holdMonths > 0) {
    const endMonth = addMonths(cursor, Math.ceil(template.holdMonths) - 1);
    phases.push({
      productionId: production.productionId,
      name: production.name,
      phase: 'Hold / Hiatus',
      phaseCode: 'HL',
      startMonth: cursor,
      endMonth,
      durationMonths: Math.ceil(template.holdMonths),
      stagesNeeded: production.stagesAssigned.length,
      officeSf: Math.round(production.officeSf * 0.5),
      millSf: Math.round(production.millSf * 0.25),
      gePctOfPeak: 5,
      ancillaryPctOfPeak: 15,
    });
    cursor = addMonths(endMonth, 1);
  }

  // Strike
  if (template.strikeMonths > 0) {
    const endMonth = addMonths(cursor, Math.max(1, Math.ceil(template.strikeMonths)) - 1);
    phases.push({
      productionId: production.productionId,
      name: production.name,
      phase: 'Strike / Wrap',
      phaseCode: 'ST',
      startMonth: cursor,
      endMonth,
      durationMonths: Math.max(1, Math.ceil(template.strikeMonths)),
      stagesNeeded: production.stagesAssigned.length,
      officeSf: production.officeSf,
      millSf: 0,
      gePctOfPeak: 25,
      ancillaryPctOfPeak: 30,
    });
    cursor = addMonths(endMonth, 1);
  }

  // Post-Production (no stages)
  if (template.postMonths > 0) {
    const endMonth = addMonths(cursor, Math.ceil(template.postMonths) - 1);
    phases.push({
      productionId: production.productionId,
      name: production.name,
      phase: 'Post-Production',
      phaseCode: 'PO',
      startMonth: cursor,
      endMonth,
      durationMonths: Math.ceil(template.postMonths),
      stagesNeeded: 0,
      officeSf: production.officeSf,
      millSf: 0,
      gePctOfPeak: 0,
      ancillaryPctOfPeak: 5,
    });
  }

  return phases;
}

/**
 * For a given production and month, determine which phase it's in.
 * Returns the PhaseCode or null if the production isn't active that month.
 */
export function getPhaseForMonth(
  phases: ProductionPhase[],
  productionId: string,
  month: string
): PhaseCode | null {
  const prodPhases = phases.filter(p => p.productionId === productionId);
  for (const phase of prodPhases) {
    if (month >= phase.startMonth && month <= phase.endMonth) {
      return phase.phaseCode;
    }
  }
  return null;
}
