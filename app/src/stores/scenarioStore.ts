import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Scenario } from '@/types';

const DEFAULT_SCENARIO: Scenario = {
  id: 'base-case',
  name: 'Base Case',
  createdAt: '2026-01-01T00:00:00.000Z',
};

interface ScenarioState {
  scenarios: Scenario[];
  activeScenarioId: string;
  createScenario: (name: string) => string;
  deleteScenario: (id: string) => void;
  renameScenario: (id: string, name: string) => void;
  setActiveScenario: (id: string) => void;
}

export const useScenarioStore = create<ScenarioState>()(
  persist(
    (set, get) => ({
      scenarios: [DEFAULT_SCENARIO],
      activeScenarioId: DEFAULT_SCENARIO.id,

      createScenario: (name: string) => {
        const id = `scenario-${Date.now()}`;
        const newScenario: Scenario = {
          id,
          name,
          createdAt: new Date().toISOString(),
        };
        set((state) => ({
          scenarios: [...state.scenarios, newScenario],
          activeScenarioId: id,
        }));
        return id;
      },

      deleteScenario: (id: string) => {
        const { scenarios, activeScenarioId } = get();
        // Prevent deleting the last scenario
        if (scenarios.length <= 1) return;
        const filtered = scenarios.filter((s) => s.id !== id);
        set({
          scenarios: filtered,
          activeScenarioId:
            activeScenarioId === id ? filtered[0].id : activeScenarioId,
        });
      },

      renameScenario: (id: string, name: string) => {
        set((state) => ({
          scenarios: state.scenarios.map((s) =>
            s.id === id ? { ...s, name } : s
          ),
        }));
      },

      setActiveScenario: (id: string) => {
        set({ activeScenarioId: id });
      },
    }),
    {
      name: 'scenario-store',
    }
  )
);
