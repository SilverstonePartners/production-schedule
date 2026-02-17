import { useState } from 'react';
import { Plus } from 'lucide-react';
import type { Production } from '@/types';
import { ProductionList } from './ProductionList';
import { ProductionForm } from './ProductionForm';

export function ProductionsPage() {
  const [formOpen, setFormOpen] = useState(false);
  const [editingProduction, setEditingProduction] = useState<Production | undefined>(undefined);

  function handleAdd() {
    setEditingProduction(undefined);
    setFormOpen(true);
  }

  function handleEdit(production: Production) {
    setEditingProduction(production);
    setFormOpen(true);
  }

  function handleClose() {
    setFormOpen(false);
    setEditingProduction(undefined);
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Productions</h1>
        <button
          onClick={handleAdd}
          className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 transition-colors"
        >
          <Plus className="h-4 w-4" />
          Add Production
        </button>
      </div>

      {/* Production list */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <ProductionList onEdit={handleEdit} />
      </div>

      {/* Modal form */}
      {formOpen && (
        <ProductionForm production={editingProduction} onClose={handleClose} />
      )}
    </div>
  );
}
