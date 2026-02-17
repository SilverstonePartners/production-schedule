import { useMemo, useCallback } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import type { MonthlySummary } from '@/types';
import { formatCurrency } from '@/lib/utils';

const SLICES = [
  { key: 'stage', name: 'Stage', color: '#3b82f6' },
  { key: 'office', name: 'Office', color: '#6366f1' },
  { key: 'mill', name: 'Mill', color: '#a855f7' },
  { key: 'ge', name: 'G&E', color: '#22c55e' },
  { key: 'ancillary', name: 'Ancillary', color: '#f97316' },
] as const;

interface RevenuePieChartProps {
  monthlySummaries: MonthlySummary[];
}

interface PieDataRow {
  name: string;
  value: number;
  color: string;
  pct: number;
}

interface CustomLabelProps {
  cx: number;
  cy: number;
  midAngle: number;
  innerRadius: number;
  outerRadius: number;
  pct: number;
}

const RADIAN = Math.PI / 180;

function renderCustomLabel({
  cx,
  cy,
  midAngle,
  innerRadius,
  outerRadius,
  pct,
}: CustomLabelProps) {
  if (pct < 3) return null;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text
      x={x}
      y={y}
      fill="white"
      textAnchor="middle"
      dominantBaseline="central"
      fontSize={12}
      fontWeight={600}
    >
      {`${pct.toFixed(0)}%`}
    </text>
  );
}

export function RevenuePieChart({ monthlySummaries }: RevenuePieChartProps) {
  const pieData = useMemo<PieDataRow[]>(() => {
    const totals = monthlySummaries.reduce(
      (acc, m) => ({
        stage: acc.stage + m.stageRevenue,
        office: acc.office + m.officeRevenue,
        mill: acc.mill + m.millRevenue,
        ge: acc.ge + m.geGrossRevenue,
        ancillary: acc.ancillary + m.ancillaryRevenue,
      }),
      { stage: 0, office: 0, mill: 0, ge: 0, ancillary: 0 },
    );

    const grandTotal =
      totals.stage + totals.office + totals.mill + totals.ge + totals.ancillary;

    return SLICES.map((s) => {
      const value = totals[s.key];
      return {
        name: s.name,
        value,
        color: s.color,
        pct: grandTotal > 0 ? (value / grandTotal) * 100 : 0,
      };
    }).filter((d) => d.value > 0);
  }, [monthlySummaries]);

  const renderLabel = useCallback(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (props: any) => {
      const entry = pieData[props.index as number];
      return renderCustomLabel({ ...props, pct: entry?.pct ?? 0 });
    },
    [pieData],
  );

  if (pieData.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center text-gray-400 text-sm">
        No revenue data available
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
      <h3 className="mb-4 text-sm font-semibold text-gray-700">
        Revenue Mix
      </h3>
      <ResponsiveContainer width="100%" height={320}>
        <PieChart>
          <Pie
            data={pieData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={110}
            paddingAngle={2}
            dataKey="value"
            label={renderLabel}
            labelLine={false}
          >
            {pieData.map((entry) => (
              <Cell key={entry.name} fill={entry.color} stroke="white" strokeWidth={2} />
            ))}
          </Pie>
          <Tooltip
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            formatter={((value: any, name: any) => [formatCurrency(Number(value ?? 0), true), String(name)]) as any}
            contentStyle={{
              borderRadius: '8px',
              border: '1px solid #e5e7eb',
              fontSize: '12px',
            }}
          />
          <Legend
            wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
