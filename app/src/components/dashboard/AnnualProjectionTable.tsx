import type { AnnualProjection } from '@/types';
import { formatCurrency, formatPercent } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface AnnualProjectionTableProps {
  projections: AnnualProjection[];
}

export function AnnualProjectionTable({ projections }: AnnualProjectionTableProps) {
  if (projections.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center text-gray-400 text-sm">
        No projection data available
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-gray-200 bg-white shadow-sm">
      <h3 className="px-5 pt-5 pb-3 text-sm font-semibold text-gray-700">
        15-Year Annual Projection
      </h3>
      <div className="max-h-[360px] overflow-auto">
        <table className="w-full text-xs">
          <thead className="sticky top-0 z-10 bg-gray-50">
            <tr className="border-b border-gray-200">
              <th className="px-3 py-2 text-left font-semibold text-gray-600">Year</th>
              <th className="px-3 py-2 text-right font-semibold text-gray-600">Total Revenue</th>
              <th className="px-3 py-2 text-right font-semibold text-gray-600">Total Costs</th>
              <th className="px-3 py-2 text-right font-semibold text-gray-600">Gross OCF</th>
              <th className="px-3 py-2 text-right font-semibold text-gray-600">OCF Margin</th>
              <th className="px-3 py-2 text-right font-semibold text-gray-600">Utilization</th>
            </tr>
          </thead>
          <tbody>
            {projections.map((row) => (
              <tr
                key={row.year}
                className={cn(
                  'border-b border-gray-100 transition-colors hover:bg-gray-50',
                  row.year === 1 && 'bg-blue-50 font-semibold hover:bg-blue-100',
                  row.year > 1 && row.year % 2 === 0 && 'bg-gray-50/50',
                )}
              >
                <td className="px-3 py-2 text-left text-gray-800">
                  {row.year === 1 ? 'Yr 1' : `Yr ${row.year}`}
                </td>
                <td className="px-3 py-2 text-right text-gray-800">
                  {formatCurrency(row.totalRevenue, true)}
                </td>
                <td className="px-3 py-2 text-right text-gray-800">
                  {formatCurrency(row.totalCosts, true)}
                </td>
                <td
                  className={cn(
                    'px-3 py-2 text-right',
                    row.grossOcf >= 0 ? 'text-green-700' : 'text-red-700',
                  )}
                >
                  {formatCurrency(row.grossOcf, true)}
                </td>
                <td
                  className={cn(
                    'px-3 py-2 text-right',
                    row.ocfMarginPct >= 30 ? 'text-green-700' : 'text-gray-800',
                  )}
                >
                  {formatPercent(row.ocfMarginPct)}
                </td>
                <td className="px-3 py-2 text-right text-gray-800">
                  {formatPercent(row.totalUtilizationPct)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
