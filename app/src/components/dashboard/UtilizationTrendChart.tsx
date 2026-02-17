import { useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
  ResponsiveContainer,
} from 'recharts';
import type { MonthlySummary } from '@/types';
import { parseMonth } from '@/lib/monthUtils';
import { formatPercent } from '@/lib/utils';

const MONTH_NAMES = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

const TARGET_UTILIZATION = 77;

interface UtilizationTrendChartProps {
  monthlySummaries: MonthlySummary[];
}

interface ChartDataRow {
  label: string;
  month: string;
  phase1: number;
  phase2: number;
  total: number;
}

export function UtilizationTrendChart({ monthlySummaries }: UtilizationTrendChartProps) {
  const chartData = useMemo<ChartDataRow[]>(() => {
    return monthlySummaries.map((s) => {
      const { month } = parseMonth(s.month);
      return {
        label: MONTH_NAMES[month - 1],
        month: s.month,
        phase1: Math.round(s.utilizationPhase1Pct * 10) / 10,
        phase2: Math.round(s.utilizationPhase2Pct * 10) / 10,
        total: Math.round(s.utilizationTotalPct * 10) / 10,
      };
    });
  }, [monthlySummaries]);

  if (chartData.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center text-gray-400 text-sm">
        No utilization data available
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
      <h3 className="mb-4 text-sm font-semibold text-gray-700">
        Stage Utilization Trend
      </h3>
      <ResponsiveContainer width="100%" height={320}>
        <LineChart data={chartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="label"
            tick={{ fontSize: 12, fill: '#6b7280' }}
            axisLine={{ stroke: '#d1d5db' }}
          />
          <YAxis
            domain={[0, 100]}
            tickFormatter={(v: number) => `${v}%`}
            tick={{ fontSize: 12, fill: '#6b7280' }}
            axisLine={{ stroke: '#d1d5db' }}
          />
          <Tooltip
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            formatter={((value: any, name: any) => [formatPercent(Number(value ?? 0)), String(name)]) as any}
            contentStyle={{
              borderRadius: '8px',
              border: '1px solid #e5e7eb',
              fontSize: '12px',
            }}
          />
          <Legend
            wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }}
          />
          <ReferenceLine
            y={TARGET_UTILIZATION}
            stroke="#ef4444"
            strokeDasharray="6 3"
            label={{
              value: `Target ${TARGET_UTILIZATION}%`,
              position: 'insideTopRight',
              fill: '#ef4444',
              fontSize: 11,
            }}
          />
          <Line
            type="monotone"
            dataKey="phase1"
            name="Phase 1"
            stroke="#3b82f6"
            strokeWidth={2}
            dot={{ r: 3, fill: '#3b82f6' }}
            activeDot={{ r: 5 }}
          />
          <Line
            type="monotone"
            dataKey="phase2"
            name="Phase 2"
            stroke="#f97316"
            strokeWidth={2}
            dot={{ r: 3, fill: '#f97316' }}
            activeDot={{ r: 5 }}
          />
          <Line
            type="monotone"
            dataKey="total"
            name="Total"
            stroke="#22c55e"
            strokeWidth={2}
            strokeDasharray="5 3"
            dot={{ r: 3, fill: '#22c55e' }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
