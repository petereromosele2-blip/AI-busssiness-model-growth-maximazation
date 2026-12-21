import { STATUS_META } from '../data/frameworkData';
import { StatusKey } from '../types/framework';

interface StatusBadgeProps {
  status: StatusKey;
  size?: 'sm' | 'md';
  showHex?: boolean;
}

export function StatusBadge({
  status,
  size = 'md',
  showHex = false,
}: StatusBadgeProps) {
  const meta = STATUS_META[status];
  const sizeClass =
    size === 'sm' ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-sm';

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-md border font-semibold whitespace-nowrap ${sizeClass}`}
      style={{
        backgroundColor: meta.bg,
        borderColor: meta.border,
        color: meta.text,
      }}
    >
      <span
        aria-hidden="true"
        className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-sm text-[11px] font-bold text-white"
        style={{
          backgroundColor: meta.hex,
          color: status === 'Needs attention' ? '#111827' : '#FFFFFF',
        }}
      >
        {meta.glyph}
      </span>
      <span>{status}</span>
      {showHex && (
        <span className="font-mono text-xs font-medium opacity-90">
          {meta.hex}
        </span>
      )}
    </span>
  );
}
