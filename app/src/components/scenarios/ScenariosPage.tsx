import { useMemo } from 'react';
import { useProductionStore } from '@/stores/productionStore';
import { useReferenceDataStore } from '@/stores/referenceDataStore';
import { useScenarioStore } from '@/stores/scenarioStore';
import { computeMonthlySummaries } from '@/engine/monthlySummary';
import { computeAnnualProjection } from '@/engine/annualProjection';
import { ScenarioManager } from './ScenarioManager';
import { ComparisonTable } from './ComparisonTable';
import { SensitivitySliders } from './SensitivitySliders';
import { Info } from 'lucide-react';

/** The 12-month window used for Year 1 projections. */
const START_MONTH = '2026-01';
const END_MONTH = '2026-12';

export function ScenariosPage() {
  const { productions, phases, scheduleGrid } = useProductionStore();
  const { stages } = useReferenceDataStore();
  const activeScenarioId = useScenarioStore((s) => s.activeScenarioId);
  const scenarios = useScenarioStore((s) => s.scenarios);

  const activeScenario = scenarios.find((s) => s.id === activeScenarioId);

  // Compute monthly summaries for the 12-month window
  const monthlySummaries = useMemo(
    () =>
      computeMonthlySummaries(
        stages,
        productions,
        phases,
        scheduleGrid,
        START_MONTH,
        END_MONTH
      ),
    [stages, productions, phases, scheduleGrid]
  );

  // Compute annual projection from monthly summaries
  const annualProjections = useMemo(
    () => computeAnnualProjection(monthlySummaries, 1),
    [monthlySummaries]
  );

  const year1Projection =
    annualProjections.length > 0 ? annualProjections[0] : null;

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Page header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">
          Scenario Comparison
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Manage scenarios, review key metrics, and run sensitivity analysis for
          the active schedule.
          {activeScenario && (
            <span className="ml-1 font-medium text-blue-600">
              Currently viewing: {activeScenario.name}
            </span>
          )}
        </p>
      </div>

      {/* Scenario Manager */}
      <ScenarioManager />

      {/* Two-column layout: Comparison Table + Sensitivity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ComparisonTable
          monthlySummaries={monthlySummaries}
          annualProjection={year1Projection}
        />
        <SensitivitySliders annualProjection={year1Projection} />
      </div>

      {/* Explanatory note */}
      <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 flex gap-3">
        <Info className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
        <div className="text-sm text-blue-800 space-y-2">
          <p className="font-medium">About Scenario Comparison</p>
          <p>
            Scenarios let you explore different assumptions for your production
            schedule. Each scenario is a named configuration that can be quickly
            switched between. The metrics table and sensitivity sliders update in
            real time based on the current production data.
          </p>
          <p>
            In this simplified model, all scenarios share the same underlying
            production store. To implement full multi-scenario support, each
            scenario would maintain its own independent set of productions,
            phases, and schedule assignments, allowing true side-by-side
            comparison of different pipeline configurations.
          </p>
        </div>
      </div>
    </div>
  );
}
