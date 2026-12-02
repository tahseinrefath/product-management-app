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
    <div className="glass-panel flex flex-wrap items-center justify-between gap-3 rounded-2xl border-[#5B46D6]/25 bg-[#EDE9FE]/85 px-4 py-3 text-[#18181B]">
      <div className="flex items-center gap-2 text-sm font-medium">
        <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[#5B46D6] px-2 text-xs font-bold text-white">
          {selectedCount}
        </span>
        <span className="font-semibold">
          {selectedCount === 1 ? 'product selected' : 'products selected'}
        </span>
        <button
          type="button"
          onClick={onClearSelection}
          className="ml-1 inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-xs font-medium text-[#5B5570] hover:bg-white/70 hover:text-[#18181B]"
        >
          <X className="h-3.5 w-3.5" />
          Clear
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => onBulkStatusChange('Active')}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#5B46D6] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#4C38C2]"
        >
          <CheckCircle className="h-3.5 w-3.5" />
          Set Active
        </button>

        <button
          type="button"
          onClick={() => onBulkStatusChange('Inactive')}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#5B5570]/20 bg-white/85 px-3 py-1.5 text-xs font-semibold text-[#18181B] transition-colors hover:bg-white"
        >
          <XCircle className="h-3.5 w-3.5" />
          Set Inactive
        </button>

        <button
          type="button"
          onClick={onBulkDuplicate}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#5B46D6]/30 bg-white/85 px-3 py-1.5 text-xs font-semibold text-[#5B46D6] transition-colors hover:bg-[#EDE9FE]"
        >
          <Copy className="h-3.5 w-3.5" />
          Duplicate / Copy
        </button>

        <button
          type="button"
          onClick={onBulkDelete}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#DC2626] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#B91C1C]"
        >
          <Trash2 className="h-3.5 w-3.5" />
          Delete Selected
        </button>
      </div>
    </div>
  );
}
