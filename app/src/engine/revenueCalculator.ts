import type { PhaseCode } from '@/types';
import { HOLD_DISCOUNT_FACTOR, WEEKS_PER_MONTH, SUBRENTAL_PCT } from '@/constants/rates';
import { GE_PHASE_FACTORS, ANCILLARY_PHASE_FACTORS } from '@/constants/phaseFactors';

/**
 * Calculate stage rental revenue for one stage in one month.
 */
export function calcStageRevenue(
  stageSf: number,
  rateSfMonth: number,
  phaseCode: PhaseCode | null
): number {
  if (!phaseCode || phaseCode === 'PO') return 0;
  const factor = phaseCode === 'HL' ? HOLD_DISCOUNT_FACTOR : 1.0;
  return stageSf * rateSfMonth * factor;
}

/**
 * Calculate office rental revenue for one production in one month.
 * Offices are occupied during all phases including post-production.
 */
export function calcOfficeRevenue(
  officeSf: number,
  rateSfMonth: number,
  phaseCode: PhaseCode | null
): number {
  if (!phaseCode) return 0;
  return officeSf * rateSfMonth;
}

/**
 * Calculate mill rental revenue for one production in one month.
 * Mills are occupied during PR and SH only.
 */
export function calcMillRevenue(
  millSf: number,
  rateSfMonth: number,
  phaseCode: PhaseCode | null
): number {
  if (!phaseCode) return 0;
  if (phaseCode === 'PR' || phaseCode === 'SH') {
    return millSf * rateSfMonth;
  }
  return 0;
}

/**
 * Calculate G&E revenue for one production in one month.
 */
export function calcGERevenue(
  geRevPerShootWeek: number,
  phaseCode: PhaseCode | null
): { gross: number; subrentalCost: number; net: number } {
  if (!phaseCode) return { gross: 0, subrentalCost: 0, net: 0 };
  const phaseFactor = GE_PHASE_FACTORS[phaseCode] ?? 0;
  const gross = geRevPerShootWeek * WEEKS_PER_MONTH * phaseFactor;
  const subrentalCost = gross * SUBRENTAL_PCT;
  return { gross, subrentalCost, net: gross - subrentalCost };
}

/**
 * Calculate ancillary revenue for one production in one month.
 * Uses the per-month rate from the production type and phase factor.
 */
export function calcAncillaryRevenue(
  ancillaryRevPerShootMonth: number,
  phaseCode: PhaseCode | null
): number {
  if (!phaseCode) return 0;
  const phaseFactor = ANCILLARY_PHASE_FACTORS[phaseCode] ?? 0;
  return ancillaryRevPerShootMonth * phaseFactor;
}
