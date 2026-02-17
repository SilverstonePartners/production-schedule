import { useState, useRef, useEffect } from 'react';
import { Plus, Trash2, Check, X } from 'lucide-react';
import { useScenarioStore } from '@/stores/scenarioStore';
import { cn } from '@/lib/utils';
import type { Scenario } from '@/types';

export function ScenarioManager() {
  const {
    scenarios,
    activeScenarioId,
    createScenario,
    deleteScenario,
    renameScenario,
    setActiveScenario,
  } = useScenarioStore();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const editInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editingId && editInputRef.current) {
      editInputRef.current.focus();
      editInputRef.current.select();
    }
  }, [editingId]);

  function handleCreate() {
    const count = scenarios.length + 1;
    createScenario(`Scenario ${count}`);
  }

  function handleStartRename(scenario: Scenario) {
    setEditingId(scenario.id);
    setEditName(scenario.name);
    setDeleteConfirmId(null);
  }

  function handleConfirmRename() {
    if (editingId && editName.trim()) {
      renameScenario(editingId, editName.trim());
    }
    setEditingId(null);
    setEditName('');
  }

  function handleCancelRename() {
    setEditingId(null);
    setEditName('');
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter') {
      handleConfirmRename();
    } else if (e.key === 'Escape') {
      handleCancelRename();
    }
  }

  function handleDelete(id: string) {
    if (deleteConfirmId === id) {
      deleteScenario(id);
      setDeleteConfirmId(null);
    } else {
      setDeleteConfirmId(id);
    }
  }

  return (
    <div className="rounded-lg border border-gray-200 bg-white shadow-sm">
      <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-gray-900">Scenarios</h3>
          <p className="text-xs text-gray-500 mt-0.5">
            Manage and switch between scenarios
          </p>
        </div>
        <button
          onClick={handleCreate}
          className="inline-flex items-center gap-1.5 rounded-md bg-slate-800 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-700 transition-colors"
        >
          <Plus className="h-3.5 w-3.5" />
          New Scenario
        </button>
      </div>

      <ul className="divide-y divide-gray-100">
        {scenarios.map((scenario) => {
          const isActive = scenario.id === activeScenarioId;
          const isEditing = editingId === scenario.id;
          const isConfirmingDelete = deleteConfirmId === scenario.id;

          return (
            <li
              key={scenario.id}
              className={cn(
                'flex items-center gap-3 px-5 py-3 transition-colors',
                isActive
                  ? 'bg-blue-50 border-l-4 border-l-blue-500'
                  : 'border-l-4 border-l-transparent hover:bg-gray-50'
              )}
            >
              {/* Active indicator */}
              <div
                className={cn(
                  'h-2 w-2 rounded-full flex-shrink-0',
                  isActive ? 'bg-blue-500' : 'bg-gray-300'
                )}
              />

              {/* Scenario name (click to activate, double-click to rename) */}
              <div className="flex-1 min-w-0">
                {isEditing ? (
                  <div className="flex items-center gap-1.5">
                    <input
                      ref={editInputRef}
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      onKeyDown={handleKeyDown}
                      onBlur={handleConfirmRename}
                      className="flex-1 text-sm px-2 py-0.5 border border-blue-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                    <button
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={handleConfirmRename}
                      className="p-0.5 text-green-600 hover:text-green-700"
                      title="Confirm"
                    >
                      <Check className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={handleCancelRename}
                      className="p-0.5 text-gray-400 hover:text-gray-600"
                      title="Cancel"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setActiveScenario(scenario.id)}
                    onDoubleClick={() => handleStartRename(scenario)}
                    className="text-left w-full group"
                  >
                    <span
                      className={cn(
                        'text-sm font-medium truncate block',
                        isActive ? 'text-blue-800' : 'text-gray-700'
                      )}
                    >
                      {scenario.name}
                    </span>
                    <span className="text-xs text-gray-400">
                      Created{' '}
                      {new Date(scenario.createdAt).toLocaleDateString()}
                      {!isActive && (
                        <span className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity text-blue-500">
                          Click to activate
                        </span>
                      )}
                    </span>
                  </button>
                )}
              </div>

              {/* Actions */}
              {!isEditing && (
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  {isActive && (
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-600 bg-blue-100 px-2 py-0.5 rounded-full">
                      Active
                    </span>
                  )}
                  {scenarios.length > 1 && (
                    <button
                      onClick={() => handleDelete(scenario.id)}
                      onBlur={() => setDeleteConfirmId(null)}
                      className={cn(
                        'p-1.5 rounded transition-colors',
                        isConfirmingDelete
                          ? 'bg-red-100 text-red-600 hover:bg-red-200'
                          : 'text-gray-400 hover:text-red-500 hover:bg-red-50'
                      )}
                      title={
                        isConfirmingDelete
                          ? 'Click again to confirm delete'
                          : 'Delete scenario'
                      }
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ul>

      <div className="px-5 py-3 bg-gray-50 border-t border-gray-100 rounded-b-lg">
        <p className="text-xs text-gray-400 italic">
          Double-click a scenario name to rename it. In this simplified model,
          all scenarios share the same production data store. Full multi-scenario
          support would require separate stores per scenario.
        </p>
      </div>
    </div>
  );
}
