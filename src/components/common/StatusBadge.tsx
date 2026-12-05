import { Archive, Pencil, Radio } from 'lucide-react';
import type { AuditStatus, VersionStatus } from '../../types';

const VERSION_ICONS = { Published: Radio, Draft: Pencil, Archived: Archive } as const;
const GREEN = new Set(['Published', 'Aktif', 'Active']);

/** Pill status gaya AutoAudit: titik 6px + (ikon untuk status versi) + teks. Status tidak hanya dibedakan warna. */
export function StatusBadge({ status }: { status: VersionStatus | AuditStatus | 'Active' }) {
  const Icon = status in VERSION_ICONS ? VERSION_ICONS[status as VersionStatus] : null;
  return (
    <span className={`badge ${GREEN.has(status) ? 'badge-green' : 'badge-neutral'}`}>
      <span className="badge-dot" aria-hidden="true" />
      {Icon && <Icon size={12} aria-hidden="true" />}
      {status}
    </span>
  );
}
