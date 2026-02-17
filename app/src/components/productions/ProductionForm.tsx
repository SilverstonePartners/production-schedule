import { useState, useCallback } from 'react';
import { nanoid } from 'nanoid';
import { X } from 'lucide-react';
import type { Production, BudgetTier, DealStatus, ProductionType } from '@/types';
import { useReferenceDataStore } from '@/stores/referenceDataStore';
import { useProductionStore } from '@/stores/productionStore';
import { generatePhases } from '@/engine/phaseGenerator';
import { addMonths } from '@/lib/monthUtils';
import { formatCurrency } from '@/lib/utils';

interface ProductionFormProps {
  production?: Production;
  onClose: () => void;
}

const BUDGET_TIERS: BudgetTier[] = ['Small', 'Medium', 'Large'];
const DEAL_STATUSES: DealStatus[] = ['Confirmed', 'Probable', 'Prospective'];

const ALL_STAGES = Array.from({ length: 23 }, (_, i) => {
  const num = (i + 1).toString().padStart(2, '0');
  return `S${num}`;
});

function computeEndMonth(startMonth: string, template: ProductionType): string {
  const totalMonths =
    Math.ceil(template.prepMonths) +
    Math.ceil(template.shootMonths) +
    Math.ceil(template.holdMonths) +
    Math.max(1, Math.ceil(template.strikeMonths)) +
    Math.ceil(template.postMonths);
  return addMonths(startMonth, totalMonths - 1);
}

export function ProductionForm({ production, onClose }: ProductionFormProps) {
  const productionTypes = useReferenceDataStore((s) => s.productionTypes);
  const addProduction = useProductionStore((s) => s.addProduction);
  const updateProduction = useProductionStore((s) => s.updateProduction);

  const isEditing = !!production;

  const [name, setName] = useState(production?.name ?? '');
  const [typeCode, setTypeCode] = useState(production?.typeCode ?? '');
  const [client, setClient] = useState(production?.client ?? '');
  const [episodes, setEpisodes] = useState(production?.episodes ?? 1);
  const [budgetTier, setBudgetTier] = useState<BudgetTier>(production?.budgetTier ?? 'Medium');
  const [startMonth, setStartMonth] = useState(production?.campusStartMonth ?? '2026-01');
  const [stagesAssigned, setStagesAssigned] = useState<string[]>(production?.stagesAssigned ?? []);
  const [officeSf, setOfficeSf] = useState(production?.officeSf ?? 0);
  const [millSf, setMillSf] = useState(production?.millSf ?? 0);
  const [geRate, setGeRate] = useState(production?.geRevPerShootWeek ?? 0);
  const [dealStatus, setDealStatus] = useState<DealStatus>(production?.dealStatus ?? 'Prospective');

  const selectedTemplate = productionTypes.find((t) => t.typeCode === typeCode);

  const endMonth = selectedTemplate
    ? computeEndMonth(startMonth, selectedTemplate)
    : startMonth;

  const handleTypeChange = useCallback(
    (newTypeCode: string) => {
      setTypeCode(newTypeCode);
      const template = productionTypes.find((t) => t.typeCode === newTypeCode);
      if (template) {
        setOfficeSf(template.officeSf);
        setMillSf(template.millSf);
        setGeRate(template.geRevPerShootWeek);
        setBudgetTier(template.budgetTier);
        setEpisodes(template.typicalEpisodes);

        // Auto-select the typical number of stages starting from the first unselected
        const count = template.typicalStages;
        const selected = ALL_STAGES.slice(0, count);
        setStagesAssigned(selected);
      }
    },
    [productionTypes],
  );

  const toggleStage = (stageId: string) => {
    setStagesAssigned((prev) =>
      prev.includes(stageId)
        ? prev.filter((s) => s !== stageId)
        : [...prev, stageId].sort(),
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedTemplate) return;

    const prod: Production = {
      productionId: production?.productionId ?? `P${nanoid(8)}`,
      name,
      typeCode,
      client,
      episodes,
      budgetTier,
      campusStartMonth: startMonth,
      campusEndMonth: endMonth,
      stagesAssigned,
      officeSf,
      millSf,
      geRevPerShootWeek: geRate,
      dealStatus,
      notes: production?.notes ?? '',
    };

    const newPhases = generatePhases(prod, selectedTemplate);

    if (isEditing) {
      updateProduction(prod, newPhases);
    } else {
      addProduction(prod, newPhases);
    }

    onClose();
  };

  const canSubmit = name.trim() !== '' && typeCode !== '' && stagesAssigned.length > 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto mx-4">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">
            {isEditing ? 'Edit Production' : 'Add Production'}
          </h2>
          <button
            onClick={onClose}
            className="p-1 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-6 py-4 space-y-5">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Untitled Marvel Project"
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
              required
            />
          </div>

          {/* Type & Client row */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Production Type
              </label>
              <select
                value={typeCode}
                onChange={(e) => handleTypeChange(e.target.value)}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                required
              >
                <option value="">Select type...</option>
                {productionTypes.map((pt) => (
                  <option key={pt.typeCode} value={pt.typeCode}>
                    {pt.typeName}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Client
              </label>
              <input
                type="text"
                value={client}
                onChange={(e) => setClient(e.target.value)}
                placeholder="e.g. Netflix"
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
              />
            </div>
          </div>

          {/* Episodes, Budget Tier, Start Month row */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Episodes
              </label>
              <input
                type="number"
                min={1}
                value={episodes}
                onChange={(e) => setEpisodes(Number(e.target.value))}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Budget Tier
              </label>
              <select
                value={budgetTier}
                onChange={(e) => setBudgetTier(e.target.value as BudgetTier)}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
              >
                {BUDGET_TIERS.map((tier) => (
                  <option key={tier} value={tier}>
                    {tier}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Start Month
              </label>
              <input
                type="month"
                value={startMonth}
                onChange={(e) => setStartMonth(e.target.value)}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                required
              />
            </div>
          </div>

          {/* Computed end month display */}
          {selectedTemplate && (
            <div className="text-xs text-gray-500 -mt-2">
              Computed end month: <span className="font-medium">{endMonth}</span>
              {' '}({Math.ceil(selectedTemplate.prepMonths) +
                Math.ceil(selectedTemplate.shootMonths) +
                Math.ceil(selectedTemplate.holdMonths) +
                Math.max(1, Math.ceil(selectedTemplate.strikeMonths)) +
                Math.ceil(selectedTemplate.postMonths)} months total)
            </div>
          )}

          {/* Stages multi-select */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Stages Assigned
            </label>
            <div className="grid grid-cols-8 gap-1.5">
              {ALL_STAGES.map((stageId) => {
                const isSelected = stagesAssigned.includes(stageId);
                return (
                  <button
                    key={stageId}
                    type="button"
                    onClick={() => toggleStage(stageId)}
                    className={`rounded-md border px-2 py-1.5 text-xs font-medium transition-colors ${
                      isSelected
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-white text-gray-600 border-gray-300 hover:border-blue-400 hover:text-blue-600'
                    }`}
                  >
                    {stageId}
                  </button>
                );
              })}
            </div>
            <p className="mt-1 text-xs text-gray-400">
              {stagesAssigned.length} stage{stagesAssigned.length !== 1 ? 's' : ''} selected
            </p>
          </div>

          {/* Office SF, Mill SF, G&E Rate row */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Office SF
              </label>
              <input
                type="number"
                min={0}
                value={officeSf}
                onChange={(e) => setOfficeSf(Number(e.target.value))}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Mill SF
              </label>
              <input
                type="number"
                min={0}
                value={millSf}
                onChange={(e) => setMillSf(Number(e.target.value))}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                G&amp;E Rev/Shoot Week
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                  $
                </span>
                <input
                  type="number"
                  min={0}
                  value={geRate}
                  onChange={(e) => setGeRate(Number(e.target.value))}
                  className="w-full rounded-md border border-gray-300 pl-7 pr-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                />
              </div>
              <p className="mt-0.5 text-xs text-gray-400">
                {formatCurrency(geRate)}/wk
              </p>
            </div>
          </div>

          {/* Deal Status */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Deal Status
            </label>
            <select
              value={dealStatus}
              onChange={(e) => setDealStatus(e.target.value as DealStatus)}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
            >
              {DEAL_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          {/* Footer buttons */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!canSubmit}
              className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isEditing ? 'Update Production' : 'Add Production'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
