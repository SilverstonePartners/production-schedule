import type { ScheduleGrid, ScheduleCell, PhaseCode } from '@/types';

/** Helper to create a ScheduleCell */
function cell(productionId: string, phaseCode: PhaseCode): ScheduleCell {
  return { productionId, phaseCode };
}

/** Months covered by the seed schedule */
const MONTHS = [
  '2026-01', '2026-02', '2026-03', '2026-04', '2026-05', '2026-06',
  '2026-07', '2026-08', '2026-09', '2026-10', '2026-11', '2026-12',
] as const;

/** Build an empty row (all nulls) for a stage */
function emptyRow(): Record<string, ScheduleCell | null> {
  const row: Record<string, ScheduleCell | null> = {};
  for (const m of MONTHS) {
    row[m] = null;
  }
  return row;
}

/**
 * Seed schedule matching templates/07_stage_schedule.csv.
 * Covers stages S01-S23 for months 2026-01 through 2026-12.
 */
export const SEED_SCHEDULE: ScheduleGrid = {
  // S01: P001 PR(Jan-Mar) SH(Apr-Jul) ST(Aug) → P006 PR(Sep-Oct) SH(Nov-Dec)
  S01: {
    '2026-01': cell('P001', 'PR'),
    '2026-02': cell('P001', 'PR'),
    '2026-03': cell('P001', 'PR'),
    '2026-04': cell('P001', 'SH'),
    '2026-05': cell('P001', 'SH'),
    '2026-06': cell('P001', 'SH'),
    '2026-07': cell('P001', 'SH'),
    '2026-08': cell('P001', 'ST'),
    '2026-09': cell('P006', 'PR'),
    '2026-10': cell('P006', 'PR'),
    '2026-11': cell('P006', 'SH'),
    '2026-12': cell('P006', 'SH'),
  },
  // S02: P001 PR(Jan-Mar) SH(Apr-Jul) ST(Aug) → P006 PR(Sep-Oct) SH(Nov-Dec)
  S02: {
    '2026-01': cell('P001', 'PR'),
    '2026-02': cell('P001', 'PR'),
    '2026-03': cell('P001', 'PR'),
    '2026-04': cell('P001', 'SH'),
    '2026-05': cell('P001', 'SH'),
    '2026-06': cell('P001', 'SH'),
    '2026-07': cell('P001', 'SH'),
    '2026-08': cell('P001', 'ST'),
    '2026-09': cell('P006', 'PR'),
    '2026-10': cell('P006', 'PR'),
    '2026-11': cell('P006', 'SH'),
    '2026-12': cell('P006', 'SH'),
  },
  // S03: P001 PR(Jan-Mar) SH(Apr-Jul) ST(Aug) → P006 PR(Sep-Oct) SH(Nov-Dec)
  S03: {
    '2026-01': cell('P001', 'PR'),
    '2026-02': cell('P001', 'PR'),
    '2026-03': cell('P001', 'PR'),
    '2026-04': cell('P001', 'SH'),
    '2026-05': cell('P001', 'SH'),
    '2026-06': cell('P001', 'SH'),
    '2026-07': cell('P001', 'SH'),
    '2026-08': cell('P001', 'ST'),
    '2026-09': cell('P006', 'PR'),
    '2026-10': cell('P006', 'PR'),
    '2026-11': cell('P006', 'SH'),
    '2026-12': cell('P006', 'SH'),
  },
  // S04: P001 PR(Jan-Mar) SH(Apr-Jul) ST(Aug) → empty rest of year
  S04: {
    '2026-01': cell('P001', 'PR'),
    '2026-02': cell('P001', 'PR'),
    '2026-03': cell('P001', 'PR'),
    '2026-04': cell('P001', 'SH'),
    '2026-05': cell('P001', 'SH'),
    '2026-06': cell('P001', 'SH'),
    '2026-07': cell('P001', 'SH'),
    '2026-08': cell('P001', 'ST'),
    '2026-09': null,
    '2026-10': null,
    '2026-11': null,
    '2026-12': null,
  },
  // S05: P002 PR(Jan-Feb) SH(Mar-Oct) ST(Nov) → empty Dec
  S05: {
    '2026-01': cell('P002', 'PR'),
    '2026-02': cell('P002', 'PR'),
    '2026-03': cell('P002', 'SH'),
    '2026-04': cell('P002', 'SH'),
    '2026-05': cell('P002', 'SH'),
    '2026-06': cell('P002', 'SH'),
    '2026-07': cell('P002', 'SH'),
    '2026-08': cell('P002', 'SH'),
    '2026-09': cell('P002', 'SH'),
    '2026-10': cell('P002', 'SH'),
    '2026-11': cell('P002', 'ST'),
    '2026-12': null,
  },
  // S06: P002 PR(Jan-Feb) SH(Mar-Oct) ST(Nov) → empty Dec
  S06: {
    '2026-01': cell('P002', 'PR'),
    '2026-02': cell('P002', 'PR'),
    '2026-03': cell('P002', 'SH'),
    '2026-04': cell('P002', 'SH'),
    '2026-05': cell('P002', 'SH'),
    '2026-06': cell('P002', 'SH'),
    '2026-07': cell('P002', 'SH'),
    '2026-08': cell('P002', 'SH'),
    '2026-09': cell('P002', 'SH'),
    '2026-10': cell('P002', 'SH'),
    '2026-11': cell('P002', 'ST'),
    '2026-12': null,
  },
  // S07: P002 PR(Jan-Feb) SH(Mar-Oct) ST(Nov) → empty Dec
  S07: {
    '2026-01': cell('P002', 'PR'),
    '2026-02': cell('P002', 'PR'),
    '2026-03': cell('P002', 'SH'),
    '2026-04': cell('P002', 'SH'),
    '2026-05': cell('P002', 'SH'),
    '2026-06': cell('P002', 'SH'),
    '2026-07': cell('P002', 'SH'),
    '2026-08': cell('P002', 'SH'),
    '2026-09': cell('P002', 'SH'),
    '2026-10': cell('P002', 'SH'),
    '2026-11': cell('P002', 'ST'),
    '2026-12': null,
  },
  // S08: empty Jan → P003 PR(Feb-Mar) SH(Apr-Sep) ST(Oct) → empty Nov-Dec
  S08: {
    '2026-01': null,
    '2026-02': cell('P003', 'PR'),
    '2026-03': cell('P003', 'PR'),
    '2026-04': cell('P003', 'SH'),
    '2026-05': cell('P003', 'SH'),
    '2026-06': cell('P003', 'SH'),
    '2026-07': cell('P003', 'SH'),
    '2026-08': cell('P003', 'SH'),
    '2026-09': cell('P003', 'SH'),
    '2026-10': cell('P003', 'ST'),
    '2026-11': null,
    '2026-12': null,
  },
  // S09: empty Jan → P003 PR(Feb-Mar) SH(Apr-Sep) ST(Oct) → empty Nov-Dec
  S09: {
    '2026-01': null,
    '2026-02': cell('P003', 'PR'),
    '2026-03': cell('P003', 'PR'),
    '2026-04': cell('P003', 'SH'),
    '2026-05': cell('P003', 'SH'),
    '2026-06': cell('P003', 'SH'),
    '2026-07': cell('P003', 'SH'),
    '2026-08': cell('P003', 'SH'),
    '2026-09': cell('P003', 'SH'),
    '2026-10': cell('P003', 'ST'),
    '2026-11': null,
    '2026-12': null,
  },
  // S10: P004 PR(Jan) SH(Feb-Jun) ST(Jul) → empty Aug-Dec
  S10: {
    '2026-01': cell('P004', 'PR'),
    '2026-02': cell('P004', 'SH'),
    '2026-03': cell('P004', 'SH'),
    '2026-04': cell('P004', 'SH'),
    '2026-05': cell('P004', 'SH'),
    '2026-06': cell('P004', 'SH'),
    '2026-07': cell('P004', 'ST'),
    '2026-08': null,
    '2026-09': null,
    '2026-10': null,
    '2026-11': null,
    '2026-12': null,
  },
  // S11: empty Jan-Feb → P005 PR(Mar) SH(Apr-Jul) ST(Aug) → empty Sep-Dec
  S11: {
    '2026-01': null,
    '2026-02': null,
    '2026-03': cell('P005', 'PR'),
    '2026-04': cell('P005', 'SH'),
    '2026-05': cell('P005', 'SH'),
    '2026-06': cell('P005', 'SH'),
    '2026-07': cell('P005', 'SH'),
    '2026-08': cell('P005', 'ST'),
    '2026-09': null,
    '2026-10': null,
    '2026-11': null,
    '2026-12': null,
  },
  // S12: empty Jan-Jun → P007 PR(Jul-Aug) SH(Sep-Dec)
  S12: {
    '2026-01': null,
    '2026-02': null,
    '2026-03': null,
    '2026-04': null,
    '2026-05': null,
    '2026-06': null,
    '2026-07': cell('P007', 'PR'),
    '2026-08': cell('P007', 'PR'),
    '2026-09': cell('P007', 'SH'),
    '2026-10': cell('P007', 'SH'),
    '2026-11': cell('P007', 'SH'),
    '2026-12': cell('P007', 'SH'),
  },
  // S13: empty Jan-Jun → P007 PR(Jul-Aug) SH(Sep-Dec)  [Phase 2, online Jul]
  S13: {
    '2026-01': null,
    '2026-02': null,
    '2026-03': null,
    '2026-04': null,
    '2026-05': null,
    '2026-06': null,
    '2026-07': cell('P007', 'PR'),
    '2026-08': cell('P007', 'PR'),
    '2026-09': cell('P007', 'SH'),
    '2026-10': cell('P007', 'SH'),
    '2026-11': cell('P007', 'SH'),
    '2026-12': cell('P007', 'SH'),
  },
  // S14: empty Jan-Jun → P008 PR(Jul) SH(Aug-Nov) ST(Dec)  [Phase 2, online Jul]
  S14: {
    '2026-01': null,
    '2026-02': null,
    '2026-03': null,
    '2026-04': null,
    '2026-05': null,
    '2026-06': null,
    '2026-07': cell('P008', 'PR'),
    '2026-08': cell('P008', 'SH'),
    '2026-09': cell('P008', 'SH'),
    '2026-10': cell('P008', 'SH'),
    '2026-11': cell('P008', 'SH'),
    '2026-12': cell('P008', 'ST'),
  },
  // S15-S23: all empty (Phase 2, no productions assigned)
  S15: emptyRow(),
  S16: emptyRow(),
  S17: emptyRow(),
  S18: emptyRow(),
  S19: emptyRow(),
  S20: emptyRow(),
  S21: emptyRow(),
  S22: emptyRow(),
  S23: emptyRow(),
};
