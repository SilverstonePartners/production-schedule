import type { MonthlySummary, AnnualProjection } from '@/types';
import { cn } from '@/lib/utils';
import { formatCurrency, formatPercent, formatNumber } from '@/lib/utils';

interface ComparisonTableProps {
  monthlySummaries: MonthlySummary[];
  annualProjection: AnnualProjection | null;
  className?: string;
}

interface MetricRow {
  label: string;
  value: string;
  isHeader?: boolean;
}

export function ComparisonTable({
  monthlySummaries,
  annualProjection,
  className,
}: ComparisonTableProps) {
  // Compute summary metrics from monthly data
  const totalStageMonths = monthlySummaries.reduce(
    (sum, m) => sum + m.occupiedStagesPhase1 + m.occupiedStagesPhase2,
    0
  );

  const avgP1Util =
    monthlySummaries.length > 0
      ? monthlySummaries.reduce((sum, m) => sum + m.utilizationPhase1Pct, 0) /
        monthlySummaries.length
      : 0;

  const avgP2Util =
    monthlySummaries.length > 0
      ? monthlySummaries.reduce((sum, m) => sum + m.utilizationPhase2Pct, 0) /
        monthlySummaries.length
      : 0;

  const avgTotalUtil =
    monthlySummaries.length > 0
      ? monthlySummaries.reduce((sum, m) => sum + m.utilizationTotalPct, 0) /
        monthlySummaries.length
      : 0;

  const y1 = annualProjection;

  const rows: MetricRow[] = [
    { label: 'Utilization', value: '', isHeader: true },
    {
      label: 'Total Stage-Months Occupied',
      value: formatNumber(totalStageMonths),
    },
    {
      label: 'Avg. Phase 1 Utilization',
      value: formatPercent(avgP1Util),
    },
    {
      label: 'Avg. Phase 2 Utilization',
      value: formatPercent(avgP2Util),
    },
    {
      label: 'Avg. Total Utilization',
      value: formatPercent(avgTotalUtil),
    },
    { label: 'Year 1 Revenue', value: '', isHeader: true },
    {
      label: 'Stage Revenue',
      value: y1 ? formatCurrency(y1.stageRevenue) : '--',
    },
    {
      label: 'Office Revenue',
      value: y1 ? formatCurrency(y1.officeRevenue) : '--',
    },
    {
      label: 'Mill Revenue',
      value: y1 ? formatCurrency(y1.millRevenue) : '--',
    },
    {
      label: 'Total Space Revenue',
      value: y1 ? formatCurrency(y1.totalSpaceRevenue) : '--',
    },
    {
      label: 'G&E Gross Revenue',
      value: y1 ? formatCurrency(y1.geGrossRevenue) : '--',
    },
    {
      label: 'Ancillary Revenue',
      value: y1 ? formatCurrency(y1.ancillaryRevenue) : '--',
    },
    {
      label: 'Total Revenue',
      value: y1 ? formatCurrency(y1.totalRevenue) : '--',
    },
    { label: 'Year 1 Costs & OCF', value: '', isHeader: true },
    {
      label: 'Total Costs',
      value: y1 ? formatCurrency(y1.totalCosts) : '--',
    },
    {
      label: 'Gross OCF',
      value: y1 ? formatCurrency(y1.grossOcf) : '--',
    },
    {
      label: 'OCF Margin',
      value: y1 ? formatPercent(y1.ocfMarginPct) : '--',
    },
  ];

  return (
    <div className={cn('rounded-lg border border-gray-200 bg-white shadow-sm overflow-hidden', className)}>
      <div className="px-5 py-4 border-b border-gray-100">
        <h3 className="text-sm font-semibold text-gray-900">
          Key Metrics Summary
        </h3>
        <p className="text-xs text-gray-500 mt-0.5">
          Computed from the active scenario's production schedule
        </p>
      </div>

      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200 bg-gray-50">
            <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-2.5">
              Metric
            </th>
            <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-2.5">
              Value
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => {
            if (row.isHeader) {
              return (
                <tr
                  key={row.label}
                  className="bg-slate-100 border-t border-gray-200"
                >
                  <td
                    colSpan={2}
                    className="px-5 py-2 text-xs font-bold text-slate-700 uppercase tracking-wider"
                  >
                    {row.label}
                  </td>
                </tr>
              );
            }

            const isEvenDataRow = idx % 2 === 0;
            const isLastInSection =
              idx < rows.length - 1 && rows[idx + 1]?.isHeader;
            const isTotalRow =
              row.label === 'Total Revenue' ||
              row.label === 'Gross OCF' ||
              row.label === 'OCF Margin';

            return (
              <tr
                key={row.label}
                className={cn(
                  'transition-colors',
                  isEvenDataRow ? 'bg-white' : 'bg-gray-50/60',
                  isLastInSection && 'border-b border-gray-200',
                  isTotalRow && 'font-semibold'
                )}
              >
                <td
                  className={cn(
                    'px-5 py-2.5 text-sm',
                    isTotalRow ? 'text-gray-900' : 'text-gray-600'
                  )}
                >
                  {row.label}
                </td>
                <td
                  className={cn(
                    'px-5 py-2.5 text-sm text-right tabular-nums',
                    isTotalRow ? 'text-gray-900' : 'text-gray-700'
                  )}
                >
                  {row.value}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="px-5 py-3 bg-gray-50 border-t border-gray-200">
        <p className="text-xs text-gray-400 italic">
          Side-by-side comparison across scenarios requires switching the active
          scenario. Each scenario shares the same underlying production store in
          this simplified model.
        </p>
      </div>
    </div>
  );
}
