import type { PhaseCode } from '@/types';

export const PHASE_COLORS: Record<PhaseCode, { bg: string; text: string; border: string; label: string }> = {
  PR: { bg: 'bg-blue-400', text: 'text-blue-900', border: 'border-blue-500', label: '#60A5FA' },
  SH: { bg: 'bg-green-500', text: 'text-green-900', border: 'border-green-600', label: '#22C55E' },
  HL: { bg: 'bg-yellow-400', text: 'text-yellow-900', border: 'border-yellow-500', label: '#FACC15' },
  ST: { bg: 'bg-red-400', text: 'text-red-900', border: 'border-red-500', label: '#F87171' },
  PO: { bg: 'bg-purple-300', text: 'text-purple-900', border: 'border-purple-400', label: '#C084FC' },
};

// Production colors for distinguishing different productions on the Gantt
export const PRODUCTION_COLORS = [
  '#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6',
  '#EC4899', '#14B8A6', '#F97316', '#6366F1', '#84CC16',
  '#06B6D4', '#E11D48', '#7C3AED', '#0EA5E9', '#D946EF',
];

export function getProductionColor(index: number): string {
  return PRODUCTION_COLORS[index % PRODUCTION_COLORS.length];
}
