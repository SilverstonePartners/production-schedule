import { create } from 'zustand';
import type { Stage, ProductionType } from '@/types';
import { SEED_STAGES } from '@/data/seedStages';
import { SEED_PRODUCTION_TYPES } from '@/data/seedProductionTypes';

interface ReferenceDataState {
  stages: Stage[];
  productionTypes: ProductionType[];
}

export const useReferenceDataStore = create<ReferenceDataState>()(() => ({
  stages: SEED_STAGES,
  productionTypes: SEED_PRODUCTION_TYPES,
}));
