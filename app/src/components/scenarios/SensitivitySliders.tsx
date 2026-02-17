import { useState, useMemo } from 'react';
import type { AnnualProjection } from '@/types';
import { cn } from '@/lib/utils';
import { formatCurrency, formatPercent } from '@/lib/utils';

interface SensitivitySlidersProps {
  annualProjection: AnnualProjection | null;
  className?: string;
}

interface SliderConfig {
  id: string;
  label: string;
  min: number;
  max: number;
  step: number;
  unit: '%';
}

const SLIDERS: SliderConfig[] = [
  {
    id: 'ge_rate',
    label: 'G&E Rate Adjustment',
    min: -20,
    max: 20,
    step: 1,
    unit: '%',
  },
  {
    id: 'utilization',
    label: 'Utilization Adjustment',
    min: -15,
    max: 15,
    step: 1,
    unit: '%',
  },
  {
    id: 'stage_rate',
    label: 'Stage Rate Adjustment',
    min: -20,
    max: 20,
    step: 1,
    unit: '%',
  },
];

export function SensitivitySliders({
  annualProjection,
  className,
}: SensitivitySlidersProps) {
  const [adjustments, setAdjustments] = useState<Record<string, number>>({
    ge_rate: 0,
    utilization: 0,
    stage_rate: 0,
  });

  function handleSliderChange(id: string, value: number) {
    setAdjustments((prev) => ({ ...prev, [id]: value }));
  }

  function handleReset() {
    setAdjustments({ ge_rate: 0, utilization: 0, stage_rate: 0 });
  }

  const y1 = annualProjection;

  const adjusted = useMemo(() => {
    if (!y1) return null;

    const geFactor = 1 + adjustments.ge_rate / 100;
    const stageFactor = 1 + adjustments.stage_rate / 100;
    const utilAdj = adjustments.utilization;

    // Apply adjustments
    const adjGeRevenue = y1.geGrossRevenue * geFactor;
    const adjStageRevenue = y1.stageRevenue * stageFactor;

    // Utilization is informational -- show target
    const adjP1Util = Math.min(
      100,
      Math.max(0, y1.phase1UtilizationPct + utilAdj)
    );
    const adjP2Util = Math.min(
      100,
      Math.max(0, y1.phase2UtilizationPct + utilAdj)
    );

    // Total revenue with adjustments (office, mill, ancillary unchanged)
    const adjTotalRevenue =
      adjStageRevenue +
      y1.officeRevenue +
      y1.millRevenue +
      adjGeRevenue +
      y1.ancillaryRevenue;

    const adjOcf = adjTotalRevenue - y1.totalCosts;
    const adjOcfMargin =
      adjTotalRevenue > 0 ? (adjOcf / adjTotalRevenue) * 100 : 0;

    return {
      geRevenue: adjGeRevenue,
      stageRevenue: adjStageRevenue,
      totalRevenue: adjTotalRevenue,
      ocf: adjOcf,
      ocfMargin: adjOcfMargin,
      phase1Util: adjP1Util,
      phase2Util: adjP2Util,
    };
  }, [y1, adjustments]);

  const hasAdjustments = Object.values(adjustments).some((v) => v !== 0);

  return (
    <div
      className={cn(
        'rounded-lg border border-gray-200 bg-white shadow-sm',
        className
      )}
    >
      <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-gray-900">
            Sensitivity Analysis
          </h3>
          <p className="text-xs text-gray-500 mt-0.5">
            Adjust key assumptions to see impact on Year 1 financials
          </p>
        </div>
        {hasAdjustments && (
          <button
            onClick={handleReset}
            className="text-xs text-blue-600 hover:text-blue-700 font-medium transition-colors"
          >
            Reset All
          </button>
        )}
      </div>

      <div className="p-5 space-y-6">
        {SLIDERS.map((slider) => {
          const value = adjustments[slider.id];
          const isNonZero = value !== 0;

          // Compute base and adjusted values for display
          let baseDisplay = '--';
          let adjustedDisplay = '--';

          if (y1) {
            if (slider.id === 'ge_rate') {
              baseDisplay = formatCurrency(y1.geGrossRevenue, true);
              adjustedDisplay = adjusted
                ? formatCurrency(adjusted.geRevenue, true)
                : '--';
            } else if (slider.id === 'stage_rate') {
              baseDisplay = formatCurrency(y1.stageRevenue, true);
              adjustedDisplay = adjusted
                ? formatCurrency(adjusted.stageRevenue, true)
                : '--';
            } else if (slider.id === 'utilization') {
              baseDisplay = formatPercent(y1.totalUtilizationPct);
              adjustedDisplay = adjusted
                ? formatPercent(
                    Math.min(
                      100,
                      Math.max(0, y1.totalUtilizationPct + adjustments.utilization)
                    )
                  )
                : '--';
            }
          }

          return (
            <div key={slider.id}>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor={slider.id}
                  className="text-sm font-medium text-gray-700"
                >
                  {slider.label}
                </label>
                <span
                  className={cn(
                    'text-sm font-semibold tabular-nums min-w-[4rem] text-right',
                    value > 0
                      ? 'text-green-600'
                      : value < 0
                        ? 'text-red-600'
                        : 'text-gray-400'
                  )}
                >
                  {value > 0 ? '+' : ''}
                  {value}%
                </span>
              </div>

              <input
                id={slider.id}
                type="range"
                min={slider.min}
                max={slider.max}
                step={slider.step}
                value={value}
                onChange={(e) =>
                  handleSliderChange(slider.id, Number(e.target.value))
                }
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />

              <div className="flex items-center justify-between mt-1.5 text-xs">
                <span className="text-gray-400">
                  {slider.min}%
                </span>
                <div className="flex items-center gap-3">
                  <span className="text-gray-500">
                    Base: <span className="font-medium">{baseDisplay}</span>
                  </span>
                  {isNonZero && (
                    <span
                      className={cn(
                        'font-medium',
                        value > 0 ? 'text-green-600' : 'text-red-600'
                      )}
                    >
                      Adjusted: {adjustedDisplay}
                    </span>
                  )}
                </div>
                <span className="text-gray-400">
                  +{slider.max}%
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary row */}
      {y1 && adjusted && (
        <div className="px-5 py-4 border-t border-gray-200 bg-slate-50">
          <div className="grid grid-cols-3 gap-4">
            <div>
              <p className="text-xs text-gray-500">Adjusted Total Revenue</p>
              <p
                className={cn(
                  'text-lg font-bold tabular-nums',
                  hasAdjustments
                    ? adjusted.totalRevenue >= y1.totalRevenue
                      ? 'text-green-700'
                      : 'text-red-700'
                    : 'text-gray-900'
                )}
              >
                {formatCurrency(adjusted.totalRevenue, true)}
              </p>
              {hasAdjustments && (
                <p className="text-xs text-gray-400 tabular-nums">
                  vs. base {formatCurrency(y1.totalRevenue, true)}
                  <span
                    className={cn(
                      'ml-1',
                      adjusted.totalRevenue >= y1.totalRevenue
                        ? 'text-green-600'
                        : 'text-red-600'
                    )}
                  >
                    (
                    {adjusted.totalRevenue >= y1.totalRevenue ? '+' : ''}
                    {formatCurrency(adjusted.totalRevenue - y1.totalRevenue, true)}
                    )
                  </span>
                </p>
              )}
            </div>

            <div>
              <p className="text-xs text-gray-500">Adjusted Gross OCF</p>
              <p
                className={cn(
                  'text-lg font-bold tabular-nums',
                  hasAdjustments
                    ? adjusted.ocf >= y1.grossOcf
                      ? 'text-green-700'
                      : 'text-red-700'
                    : 'text-gray-900'
                )}
              >
                {formatCurrency(adjusted.ocf, true)}
              </p>
              {hasAdjustments && (
                <p className="text-xs text-gray-400 tabular-nums">
                  vs. base {formatCurrency(y1.grossOcf, true)}
                </p>
              )}
            </div>

            <div>
              <p className="text-xs text-gray-500">Adjusted OCF Margin</p>
              <p
                className={cn(
                  'text-lg font-bold tabular-nums',
                  hasAdjustments
                    ? adjusted.ocfMargin >= y1.ocfMarginPct
                      ? 'text-green-700'
                      : 'text-red-700'
                    : 'text-gray-900'
                )}
              >
                {formatPercent(adjusted.ocfMargin)}
              </p>
              {hasAdjustments && (
                <p className="text-xs text-gray-400 tabular-nums">
                  vs. base {formatPercent(y1.ocfMarginPct)}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="px-5 py-3 bg-gray-50 border-t border-gray-100 rounded-b-lg">
        <p className="text-xs text-gray-400 italic">
          This is a simplified sensitivity view. G&E and stage rate adjustments
          are applied as multipliers to Year 1 base revenue. Utilization
          adjustment is informational, showing the target level. Costs remain
          fixed.
        </p>
      </div>
    </div>
  );
}
