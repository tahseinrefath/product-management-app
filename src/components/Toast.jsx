import { CheckCircle2, X } from 'lucide-react';

export default function Toast({ message, onClose }) {
  if (!message) return null;

  return (
    <div className="fixed right-4 bottom-4 z-50 flex items-center gap-3 rounded-lg border border-[#C8FF00]/40 bg-[#050606] px-4 py-3 text-sm font-medium text-[#F5F3EF] shadow-lg">
      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C8FF00]" />
      <span>{message}</span>
      <button
        type="button"
        onClick={onClose}
        className="ml-2 rounded p-0.5 text-[#F5F3EF]/60 hover:bg-[#F5F3EF]/10 hover:text-[#F5F3EF]"
        aria-label="Close notification"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
