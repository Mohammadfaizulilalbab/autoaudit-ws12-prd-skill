import { useRef, type ChangeEvent } from 'react';
import { Link } from 'react-router-dom';
import { FileCode, History, Upload } from 'lucide-react';
import type { DashboardVersion } from '../../types';
import { formatDateTime, formatKb, versionLabel } from '../../utils/format';
import { Button } from '../common/Button';
import { StatusBadge } from '../common/StatusBadge';

interface VersionCardProps {
  version: DashboardVersion;
  onFileSelected: (version: DashboardVersion, file: File, trigger: HTMLButtonElement | null) => void;
}

/** Kartu versi bergaya "Manage HTML" AutoAudit: info di kiri, panel aksi di kanan (ACUAN-TAMPILAN 4.2). */
export function VersionCard({ version, onFileSelected }: VersionCardProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const uploadButtonRef = useRef<HTMLButtonElement | null>(null);
  const label = versionLabel(version.number);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    // Kosongkan agar file yang sama bisa dipilih lagi; batal memilih file tidak melakukan apa pun.
    e.target.value = '';
    // Tombol Upload menjadi tujuan fokus saat modal ringkasan ditutup.
    if (file) onFileSelected(version, file, uploadButtonRef.current);
  };

  return (
    <article className={`card version-card ${version.status === 'Published' ? 'is-published' : ''}`} aria-label={`Versi ${label}`}>
      <div className="version-main">
        <div className="version-thumb" aria-hidden="true">
          <FileCode size={28} strokeWidth={1.5} />
        </div>
        <div className="version-info">
          <div className="version-title-row">
            <h3 className="version-title">{label}</h3>
            <StatusBadge status={version.status} />
          </div>
          <p className="version-file">{version.fileName}</p>
          <dl className="meta-row">
            <div>
              <dt>Ukuran :</dt>
              <dd>{formatKb(version.fileSize)} KB</dd>
            </div>
            <div>
              <dt>Diubah :</dt>
              <dd>{formatDateTime(version.updatedAt)}</dd>
            </div>
            <div>
              <dt>Oleh :</dt>
              <dd>{version.updatedBy}</dd>
            </div>
          </dl>
        </div>
      </div>
      <div className="version-actions">
        <Button
          size="sm"
          onClick={(e) => {
            uploadButtonRef.current = e.currentTarget;
            inputRef.current?.click();
          }}
          icon={<Upload size={14} aria-hidden="true" />}
          aria-label={`Upload file ${label}`}
        >
          Upload
        </Button>
        <Link className="btn btn-secondary btn-sm" to={`/riwayat/versi/${version.id}`} aria-label={`Riwayat ${label}`}>
          <History size={14} aria-hidden="true" />
          Riwayat
        </Link>
        <input ref={inputRef} type="file" accept=".html,.htm" hidden aria-label={`Pilih file untuk ${label}`} onChange={handleChange} />
      </div>
    </article>
  );
}
