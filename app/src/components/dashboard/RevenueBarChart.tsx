import { useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import type { MonthlySummary } from '@/types';
import { parseMonth } from '@/lib/monthUtils';
import { formatCurrency } from '@/lib/utils';

const MONTH_NAMES = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

const REVENUE_STREAMS = [
  { key: 'stage', name: 'Stage', color: '#3b82f6' },
  { key: 'office', name: 'Office', color: '#6366f1' },
  { key: 'mill', name: 'Mill', color: '#a855f7' },
  { key: 'ge', name: 'G&E', color: '#22c55e' },
  { key: 'ancillary', name: 'Ancillary', color: '#f97316' },
] as const;

interface RevenueBarChartProps {
  monthlySummaries: MonthlySummary[];
}

interface ChartDataRow {
  label: string;
  month: string;
  stage: number;
  office: number;
  mill: number;
  ge: number;
  ancillary: number;
}

function formatYAxisTick(value: number): string {
  if (value === 0) return '$0';
  return `$${(value / 1_000_000).toFixed(1)}M`;
}

export function RevenueBarChart({ monthlySummaries }: RevenueBarChartProps) {
  const chartData = useMemo<ChartDataRow[]>(() => {
    return monthlySummaries.map((s) => {
      const { month } = parseMonth(s.month);
      return {
        label: MONTH_NAMES[month - 1],
        month: s.month,
        stage: s.stageRevenue,
        office: s.officeRevenue,
        mill: s.millRevenue,
        ge: s.geGrossRevenue,
        ancillary: s.ancillaryRevenue,
      };
    });
  }, [monthlySummaries]);

  if (chartData.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center text-gray-400 text-sm">
        No revenue data available
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
      <h3 className="mb-4 text-sm font-semibold text-gray-700">
        Monthly Revenue by Stream
      </h3>
      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={chartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="label"
            tick={{ fontSize: 12, fill: '#6b7280' }}
            axisLine={{ stroke: '#d1d5db' }}
          />
          <YAxis
            tickFormatter={formatYAxisTick}
            tick={{ fontSize: 12, fill: '#6b7280' }}
            axisLine={{ stroke: '#d1d5db' }}
          />
          <Tooltip
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            formatter={((value: any, name: any) => [formatCurrency(Number(value ?? 0)), String(name)]) as any}
            contentStyle={{
              borderRadius: '8px',
              border: '1px solid #e5e7eb',
              fontSize: '12px',
            }}
          />
          <Legend
            wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }}
          />
          {REVENUE_STREAMS.map((stream) => (
            <Bar
              key={stream.key}
              dataKey={stream.key}
              name={stream.name}
              stackId="revenue"
              fill={stream.color}
              radius={stream.key === 'ancillary' ? [2, 2, 0, 0] : undefined}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
