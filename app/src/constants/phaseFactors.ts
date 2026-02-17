import type { PhaseCode } from '@/types';

// G&E revenue as % of peak (shoot = 100%)
export const GE_PHASE_FACTORS: Record<PhaseCode, number> = {
  PR: 0.10,
  SH: 1.00,
  HL: 0.05,
  ST: 0.25,
  PO: 0.00,
};

// Ancillary revenue as % of peak (shoot = 100%)
export const ANCILLARY_PHASE_FACTORS: Record<PhaseCode, number> = {
  PR: 0.40,
  SH: 1.00,
  HL: 0.15,
  ST: 0.30,
  PO: 0.05,
};

// Phase display names
export const PHASE_NAMES: Record<PhaseCode, string> = {
  PR: 'Pre-Production',
  SH: 'Shoot',
  HL: 'Hold / Hiatus',
  ST: 'Strike / Wrap',
  PO: 'Post-Production',
};
