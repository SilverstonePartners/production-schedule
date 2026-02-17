import { useMemo } from 'react';
import { useProductionStore } from '@/stores/productionStore';
import { useReferenceDataStore } from '@/stores/referenceDataStore';
import { computeMonthlySummaries } from '@/engine/monthlySummary';
import { computeAnnualProjection } from '@/engine/annualProjection';
import { formatCurrency, formatPercent } from '@/lib/utils';
import { MetricCard } from './MetricCard';
import { RevenueBarChart } from './RevenueBarChart';
import { RevenuePieChart } from './RevenuePieChart';
import { UtilizationTrendChart } from './UtilizationTrendChart';
import { AnnualProjectionTable } from './AnnualProjectionTable';

export function DashboardPage() {
  const productions = useProductionStore((s) => s.productions);
  const phases = useProductionStore((s) => s.phases);
  const scheduleGrid = useProductionStore((s) => s.scheduleGrid);
  const stages = useReferenceDataStore((s) => s.stages);

  // Determine the schedule month range from productions
  const { startMonth, endMonth } = useMemo(() => {
    if (productions.length === 0) {
      return { startMonth: '2026-01', endMonth: '2026-12' };
    }
    const starts = productions.map((p) => p.campusStartMonth);
    const ends = productions.map((p) => p.campusEndMonth);
    return {
      startMonth: starts.sort()[0],
      endMonth: ends.sort().reverse()[0],
    };
  }, [productions]);

  // Compute monthly summaries
  const monthlySummaries = useMemo(
    () =>
      computeMonthlySummaries(
        stages,
        productions,
        phases,
        scheduleGrid,
        startMonth,
        endMonth,
      ),
    [stages, productions, phases, scheduleGrid, startMonth, endMonth],
  );

  // Compute annual projections from monthly summaries
  const annualProjections = useMemo(
    () => computeAnnualProjection(monthlySummaries),
    [monthlySummaries],
  );

  // Compute top-level KPIs from monthly/annual data
  const kpis = useMemo(() => {
    const avgUtilization =
      monthlySummaries.length > 0
        ? monthlySummaries.reduce((sum, m) => sum + m.utilizationTotalPct, 0) /
          monthlySummaries.length
        : 0;

    const totalRevenue = monthlySummaries.reduce(
      (sum, m) => sum + m.totalRevenue,
      0,
    );

    const totalGERevenue = monthlySummaries.reduce(
      (sum, m) => sum + m.geGrossRevenue,
      0,
    );

    const year1 = annualProjections.length > 0 ? annualProjections[0] : null;
    const ocfMargin = year1 ? year1.ocfMarginPct : 0;

    const geAttachRate =
      totalRevenue > 0 ? (totalGERevenue / totalRevenue) * 100 : 0;

    return {
      avgUtilization,
      totalRevenue,
      ocfMargin,
      geAttachRate,
    };
  }, [monthlySummaries, annualProjections]);

  // Determine trend for utilization (above/below 77% target)
  const utilizationTrend =
    kpis.avgUtilization >= 77
      ? ('up' as const)
      : kpis.avgUtilization >= 60
        ? ('neutral' as const)
        : ('down' as const);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">
          Production schedule overview and financial projections
        </p>
      </div>

      {/* Top row: KPI Metric Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          label="Avg Utilization"
          value={formatPercent(kpis.avgUtilization)}
          subtitle="Stage occupancy across all months"
          trend={utilizationTrend}
          color="blue"
        />
        <MetricCard
          label="Total Revenue (Year 1)"
          value={formatCurrency(kpis.totalRevenue, true)}
          subtitle="All streams combined"
          trend="up"
          color="green"
        />
        <MetricCard
          label="OCF Margin"
          value={formatPercent(kpis.ocfMargin)}
          subtitle="Year 1 gross operating cash flow"
          trend={kpis.ocfMargin >= 30 ? 'up' : 'neutral'}
          color="purple"
        />
        <MetricCard
          label="G&E Attach Rate"
          value={formatPercent(kpis.geAttachRate)}
          subtitle="G&E as % of total revenue"
          trend="neutral"
          color="orange"
        />
      </div>

      {/* Middle row: Revenue charts */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RevenueBarChart monthlySummaries={monthlySummaries} />
        </div>
        <div className="lg:col-span-1">
          <RevenuePieChart monthlySummaries={monthlySummaries} />
        </div>
      </div>

      {/* Bottom row: Utilization and Projection */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <UtilizationTrendChart monthlySummaries={monthlySummaries} />
        <AnnualProjectionTable projections={annualProjections} />
      </div>
    </div>
  );
}
