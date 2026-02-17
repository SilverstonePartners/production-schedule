import { useState } from 'react';
import { useProductionStore } from '@/stores/productionStore';
import { GanttGrid } from '@/components/schedule/GanttGrid';
import { GanttLegend } from '@/components/schedule/GanttLegend';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { cn } from '@/lib/utils';

export function SchedulePage() {
  const productions = useProductionStore((s) => s.productions);
  const [showProductionList, setShowProductionList] = useState(false);

  return (
    <div className="flex flex-col h-full">
      {/* Page header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-white flex-shrink-0">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Stage Schedule</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            {productions.length} active productions
          </p>
        </div>

        <div className="flex items-center gap-4">
          <GanttLegend />

          {/* Production list toggle */}
          <button
            onClick={() => setShowProductionList((prev) => !prev)}
            className={cn(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors border',
              showProductionList
                ? 'bg-slate-100 border-slate-300 text-slate-700'
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            )}
          >
            Productions
            {showProductionList ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Gantt grid area */}
        <div className="flex-1 p-4 overflow-auto">
          <GanttGrid />
        </div>

        {/* Production selector panel */}
        {showProductionList && (
          <aside className="w-72 border-l border-slate-200 bg-white flex-shrink-0 overflow-y-auto">
            <div className="px-4 py-3 border-b border-slate-200">
              <h2 className="text-sm font-semibold text-slate-700">Productions</h2>
            </div>
            <ul className="divide-y divide-slate-100">
              {productions.map((prod) => (
                <li
                  key={prod.productionId}
                  className="px-4 py-3 hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-800">
                        {prod.name}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {prod.client}
                      </p>
                    </div>
                    <span
                      className={cn(
                        'text-[10px] font-semibold px-1.5 py-0.5 rounded',
                        prod.dealStatus === 'Confirmed' && 'bg-green-100 text-green-700',
                        prod.dealStatus === 'Probable' && 'bg-yellow-100 text-yellow-700',
                        prod.dealStatus === 'Prospective' && 'bg-slate-100 text-slate-600'
                      )}
                    >
                      {prod.dealStatus}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 mt-1.5 text-[10px] text-slate-400">
                    <span>
                      {prod.campusStartMonth} to {prod.campusEndMonth}
                    </span>
                    <span>
                      {prod.stagesAssigned.length} stage{prod.stagesAssigned.length !== 1 ? 's' : ''}
                    </span>
                    <span className="font-mono">{prod.productionId}</span>
                  </div>
                </li>
              ))}
            </ul>
          </aside>
        )}
      </div>
    </div>
  );
}
