import { CheckCircle2, X } from 'lucide-react';

export default function Toast({ message, onClose }) {
  if (!message) return null;

  return (
    <div className="fixed right-4 bottom-4 z-50 flex items-center gap-3 rounded-xl border border-[#5B46D6]/25 bg-[#18181B]/90 px-4 py-3 text-sm font-medium text-white shadow-xl backdrop-blur-lg">
      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C4B5FD]" />
      <span>{message}</span>
      <button
        type="button"
        onClick={onClose}
        className="ml-2 rounded p-0.5 text-white/60 hover:bg-white/10 hover:text-white"
        aria-label="Close notification"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
