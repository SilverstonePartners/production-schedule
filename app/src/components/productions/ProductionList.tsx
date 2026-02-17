import { Pencil, Trash2 } from 'lucide-react';
import type { Production } from '@/types';
import { useProductionStore } from '@/stores/productionStore';
import { useReferenceDataStore } from '@/stores/referenceDataStore';
import { formatCurrency } from '@/lib/utils';
import { formatMonthShort, monthsBetween } from '@/lib/monthUtils';
import { DealStatusBadge } from './DealStatusBadge';
import { PhaseTimeline } from './PhaseTimeline';

interface ProductionListProps {
  onEdit: (production: Production) => void;
}

export function ProductionList({ onEdit }: ProductionListProps) {
  const productions = useProductionStore((s) => s.productions);
  const phases = useProductionStore((s) => s.phases);
  const removeProduction = useProductionStore((s) => s.removeProduction);
  const productionTypes = useReferenceDataStore((s) => s.productionTypes);

  const sorted = [...productions].sort((a, b) =>
    a.campusStartMonth.localeCompare(b.campusStartMonth),
  );

  function getTypeName(typeCode: string): string {
    const pt = productionTypes.find((t) => t.typeCode === typeCode);
    return pt?.typeName ?? typeCode;
  }

  function handleDelete(productionId: string, name: string) {
    if (window.confirm(`Delete production "${name}"? This cannot be undone.`)) {
      removeProduction(productionId);
    }
  }

  if (sorted.length === 0) {
    return (
      <div className="text-center py-16 text-gray-500">
        <p className="text-lg font-medium">No productions yet</p>
        <p className="text-sm mt-1">Click "Add Production" to get started.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
            <th className="px-4 py-3">Name</th>
            <th className="px-4 py-3">Type</th>
            <th className="px-4 py-3">Client</th>
            <th className="px-4 py-3">Stages</th>
            <th className="px-4 py-3">Duration</th>
            <th className="px-4 py-3 text-right">G&amp;E Rate</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Timeline</th>
            <th className="px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {sorted.map((prod) => {
            const prodPhases = phases.filter(
              (p) => p.productionId === prod.productionId,
            );
            const duration = monthsBetween(
              prod.campusStartMonth,
              prod.campusEndMonth,
            );

            return (
              <tr
                key={prod.productionId}
                className="hover:bg-gray-50 transition-colors"
              >
                <td className="px-4 py-3 font-medium text-gray-900">
                  {prod.name}
                </td>
                <td className="px-4 py-3 text-gray-600">
                  {getTypeName(prod.typeCode)}
                </td>
                <td className="px-4 py-3 text-gray-600">{prod.client}</td>
                <td className="px-4 py-3 text-gray-600">
                  {prod.stagesAssigned.length}
                </td>
                <td className="px-4 py-3 text-gray-600">
                  <div className="leading-tight">
                    <span>{duration} mo</span>
                    <span className="block text-xs text-gray-400">
                      {formatMonthShort(prod.campusStartMonth)} &ndash;{' '}
                      {formatMonthShort(prod.campusEndMonth)}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3 text-right text-gray-600">
                  {formatCurrency(prod.geRevPerShootWeek)}/wk
                </td>
                <td className="px-4 py-3">
                  <DealStatusBadge status={prod.dealStatus} />
                </td>
                <td className="px-4 py-3">
                  <PhaseTimeline phases={prodPhases} />
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      onClick={() => onEdit(prod)}
                      className="p-1.5 rounded-md text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                      title="Edit production"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() =>
                        handleDelete(prod.productionId, prod.name)
                      }
                      className="p-1.5 rounded-md text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                      title="Delete production"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
