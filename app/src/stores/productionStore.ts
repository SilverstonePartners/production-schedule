import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  Production,
  ProductionPhase,
  ScheduleGrid,
  ScheduleCell,
  PhaseCode,
  MonthKey,
} from '@/types';
import { monthRange } from '@/lib/monthUtils';
import { SEED_PRODUCTIONS } from '@/data/seedProductions';
import { SEED_PHASES } from '@/data/seedPhases';
import { SEED_SCHEDULE } from '@/data/seedSchedule';

interface ProductionState {
  productions: Production[];
  phases: ProductionPhase[];
  scheduleGrid: ScheduleGrid;

  addProduction: (production: Production, newPhases: ProductionPhase[]) => void;
  updateProduction: (production: Production, newPhases: ProductionPhase[]) => void;
  removeProduction: (productionId: string) => void;
  assignCell: (stageId: string, month: MonthKey, cell: ScheduleCell) => void;
  unassignCell: (stageId: string, month: MonthKey) => void;
  regenerateSchedule: () => void;
}

/**
 * Build a ScheduleGrid from productions and their phases.
 * For each production, iterate its phases that require stages (stagesNeeded > 0),
 * expand the month range, and assign each of its stages to those months.
 */
function buildScheduleGrid(
  productions: Production[],
  phases: ProductionPhase[],
  existingGrid: ScheduleGrid
): ScheduleGrid {
  // Start with empty grid preserving all stage keys
  const grid: ScheduleGrid = {};
  for (const stageId of Object.keys(existingGrid)) {
    grid[stageId] = {};
    for (const month of Object.keys(existingGrid[stageId])) {
      grid[stageId][month] = null;
    }
  }

  for (const production of productions) {
    const prodPhases = phases.filter(
      (p) => p.productionId === production.productionId
    );

    for (const phase of prodPhases) {
      // Only assign stages for phases that need them (skip Post-Production etc.)
      if (phase.stagesNeeded <= 0) continue;

      const months = monthRange(phase.startMonth, phase.endMonth);

      for (const stageId of production.stagesAssigned) {
        // Ensure the stage row exists
        if (!grid[stageId]) {
          grid[stageId] = {};
        }
        for (const month of months) {
          grid[stageId][month] = {
            productionId: production.productionId,
            phaseCode: phase.phaseCode as PhaseCode,
          };
        }
      }
    }
  }

  return grid;
}

export const useProductionStore = create<ProductionState>()(
  persist(
    (set, get) => ({
      productions: SEED_PRODUCTIONS,
      phases: SEED_PHASES,
      scheduleGrid: SEED_SCHEDULE,

      addProduction: (production: Production, newPhases: ProductionPhase[]) => {
        set((state) => ({
          productions: [...state.productions, production],
          phases: [...state.phases, ...newPhases],
        }));
        get().regenerateSchedule();
      },

      updateProduction: (production: Production, newPhases: ProductionPhase[]) => {
        set((state) => ({
          productions: state.productions.map((p) =>
            p.productionId === production.productionId ? production : p
          ),
          phases: [
            ...state.phases.filter(
              (p) => p.productionId !== production.productionId
            ),
            ...newPhases,
          ],
        }));
        get().regenerateSchedule();
      },

      removeProduction: (productionId: string) => {
        set((state) => ({
          productions: state.productions.filter(
            (p) => p.productionId !== productionId
          ),
          phases: state.phases.filter(
            (p) => p.productionId !== productionId
          ),
        }));
        get().regenerateSchedule();
      },

      assignCell: (stageId: string, month: MonthKey, cell: ScheduleCell) => {
        set((state) => {
          const stageRow = { ...(state.scheduleGrid[stageId] ?? {}) };
          stageRow[month] = cell;
          return {
            scheduleGrid: {
              ...state.scheduleGrid,
              [stageId]: stageRow,
            },
          };
        });
      },

      unassignCell: (stageId: string, month: MonthKey) => {
        set((state) => {
          const stageRow = { ...(state.scheduleGrid[stageId] ?? {}) };
          stageRow[month] = null;
          return {
            scheduleGrid: {
              ...state.scheduleGrid,
              [stageId]: stageRow,
            },
          };
        });
      },

      regenerateSchedule: () => {
        const { productions, phases, scheduleGrid } = get();
        const newGrid = buildScheduleGrid(productions, phases, scheduleGrid);
        set({ scheduleGrid: newGrid });
      },
    }),
    {
      name: 'production-store',
    }
  )
);
