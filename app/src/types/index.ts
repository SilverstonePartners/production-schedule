export type PhaseCode = 'PR' | 'SH' | 'HL' | 'ST' | 'PO';

export type BudgetTier = 'Small' | 'Medium' | 'Large';

export type DealStatus = 'Confirmed' | 'Probable' | 'Prospective';

/** YYYY-MM format */
export type MonthKey = string;

export interface Stage {
  stageId: string;
  name: string;
  campusPhase: 'Phase 1' | 'Phase 2';
  sf: number;
  rateSfYear: number;
  rateSfMonth: number;
  status: string;
  notes: string;
}

export interface Office {
  officeId: string;
  name: string;
  sf: number;
  rateSfYear: number;
  rateSfMonth: number;
  campusPhase: string;
  status: string;
}

export interface Mill {
  millId: string;
  name: string;
  sf: number;
  rateSfYear: number;
  rateSfMonth: number;
  campusPhase: string;
  status: string;
}

export interface ProductionType {
  typeCode: string;
  typeName: string;
  budgetTier: BudgetTier;
  typicalStages: number;
  prepMonths: number;
  shootMonths: number;
  holdMonths: number;
  strikeMonths: number;
  postMonths: number;
  typicalEpisodes: number;
  geRevPerShootWeek: number;
  officeSf: number;
  millSf: number;
  ancillaryRevPerShootMonth: number;
  ancillaryRevPerOtherMonth: number;
}

export interface Production {
  productionId: string;
  name: string;
  typeCode: string;
  client: string;
  episodes: number;
  budgetTier: BudgetTier;
  campusStartMonth: MonthKey;
  campusEndMonth: MonthKey;
  stagesAssigned: string[];
  officeSf: number;
  millSf: number;
  geRevPerShootWeek: number;
  dealStatus: DealStatus;
  notes: string;
}

export interface ProductionPhase {
  productionId: string;
  name: string;
  phase: string;
  phaseCode: PhaseCode;
  startMonth: MonthKey;
  endMonth: MonthKey;
  durationMonths: number;
  stagesNeeded: number;
  officeSf: number;
  millSf: number;
  gePctOfPeak: number;
  ancillaryPctOfPeak: number;
}

export interface ScheduleCell {
  productionId: string;
  phaseCode: PhaseCode;
}

export type ScheduleGrid = Record<string, Record<MonthKey, ScheduleCell | null>>;

export interface AncillaryService {
  serviceId: string;
  serviceName: string;
  unit: string;
  ratePerUnit: number;
  typicalQtyFeatureLarge: number;
  typicalQty1hrEpisodic: number;
  typicalQtyHalfHour: number;
  typicalQtyUnscripted: number;
  phaseApplicability: string;
}

export interface MonthlySummary {
  month: MonthKey;
  occupiedStagesPhase1: number;
  availableStagesPhase1: number;
  occupiedStagesPhase2: number;
  availableStagesPhase2: number;
  utilizationPhase1Pct: number;
  utilizationPhase2Pct: number;
  utilizationTotalPct: number;
  stageRevenue: number;
  officeRevenue: number;
  millRevenue: number;
  totalSpaceRevenue: number;
  geGrossRevenue: number;
  ancillaryRevenue: number;
  totalRevenue: number;
}

export interface AnnualProjection {
  year: number;
  escalationFactor: number;
  stageRevenue: number;
  officeRevenue: number;
  millRevenue: number;
  totalSpaceRevenue: number;
  geGrossRevenue: number;
  ancillaryRevenue: number;
  totalRevenue: number;
  laborCost: number;
  equipmentSubrental: number;
  fmaFacilityCost: number;
  rebateOther: number;
  totalCosts: number;
  grossOcf: number;
  ocfMarginPct: number;
  phase1UtilizationPct: number;
  phase2UtilizationPct: number;
  totalUtilizationPct: number;
}

export interface Scenario {
  id: string;
  name: string;
  createdAt: string;
}
