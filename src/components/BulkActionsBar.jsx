import { Copy, Trash2, CheckCircle, XCircle, X } from 'lucide-react';

export default function BulkActionsBar({
  selectedCount,
  onBulkStatusChange,
  onBulkDuplicate,
  onBulkDelete,
  onClearSelection,
}) {
  if (selectedCount === 0) return null;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#050606] bg-[#050606] px-4 py-3 text-[#F5F3EF]">
      <div className="flex items-center gap-2 text-sm font-medium">
        <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[#C8FF00] px-2 text-xs font-bold text-[#050606]">
          {selectedCount}
        </span>
        <span>
          {selectedCount === 1 ? 'product selected' : 'products selected'}
        </span>
        <button
          type="button"
          onClick={onClearSelection}
          className="ml-1 inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-xs text-[#F5F3EF]/75 hover:bg-[#F5F3EF]/10 hover:text-[#F5F3EF]"
        >
          <X className="h-3.5 w-3.5" />
          Clear
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => onBulkStatusChange('Active')}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#C8FF00] px-3 py-1.5 text-xs font-semibold text-[#050606] hover:opacity-90"
        >
          <CheckCircle className="h-3.5 w-3.5" />
          Set Active
        </button>

        <button
          type="button"
          onClick={() => onBulkStatusChange('Inactive')}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#F5F3EF]/30 bg-transparent px-3 py-1.5 text-xs font-medium text-[#F5F3EF] hover:bg-[#F5F3EF]/10"
        >
          <XCircle className="h-3.5 w-3.5" />
          Set Inactive
        </button>

        <button
          type="button"
          onClick={onBulkDuplicate}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#C8FF00]/60 bg-transparent px-3 py-1.5 text-xs font-medium text-[#C8FF00] hover:bg-[#C8FF00]/10"
        >
          <Copy className="h-3.5 w-3.5" />
          Duplicate / Copy
        </button>

        <button
          type="button"
          onClick={onBulkDelete}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#F5F3EF] px-3 py-1.5 text-xs font-semibold text-[#050606] hover:opacity-90"
        >
          <Trash2 className="h-3.5 w-3.5" />
          Delete Selected
        </button>
      </div>
    </div>
  );
}
