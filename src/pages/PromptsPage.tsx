import { Link } from 'react-router-dom';
import { Activity, Bookmark, Building2, Clock, History, Pencil, User } from 'lucide-react';
import { useStore } from '../store/StoreContext';
import { auditsForPrompt, clientName } from '../store/selectors';
import { EmptyState } from '../components/common/EmptyState';
import { StatusBadge } from '../components/common/StatusBadge';
import { Page } from '../components/layout/Page';
import { formatDateTime } from '../utils/format';

const ICON_COLORS = ['red', 'blue', 'yellow', 'green', 'purple', 'dark'] as const;

/** PAGE-03 Daftar Saved Prompt, setiap prompt sebagai kartu (ACUAN-TAMPILAN 4.3). */
export function PromptsPage() {
  const { data } = useStore();
  const prompts = data.prompts.filter((p) => p.clientId === data.selectedClientId);

  return (
    <Page title="Saved Prompt" crumbs={[{ label: 'Saved Prompt' }]}>
      {prompts.length === 0 ? (
        <EmptyState message="Client ini belum punya Saved Prompt." />
      ) : (
        <ul className="prompt-list" aria-label="Daftar Saved Prompt">
          {prompts.map((p, i) => {
            const count = auditsForPrompt(data, p.id).length;
            return (
              <li key={p.id} className="card prompt-card">
                <div className="prompt-card-side">
                  <span className={`icon-box icon-box-${ICON_COLORS[i % ICON_COLORS.length]}`} aria-hidden="true">
                    <Bookmark size={22} />
                  </span>
                  <StatusBadge status="Active" />
                </div>
                <div className="prompt-card-body">
                  <p className="prompt-company">
                    <Building2 size={12} aria-hidden="true" />
                    {clientName(data, p.clientId)}
                  </p>
                  <h2 className="prompt-title">
                    <Link className="prompt-title-link" to={`/prompts/${p.id}`}>
                      {p.name}
                    </Link>
                  </h2>
                  <p className="prompt-id">{p.id}</p>
                  <p className="prompt-excerpt">{p.content}</p>
                  <ul className="prompt-meta">
                    <li>
                      <Clock size={12} aria-hidden="true" />
                      Diubah: {formatDateTime(p.updatedAt)}
                    </li>
                    <li>
                      <User size={12} aria-hidden="true" />
                      Oleh: {p.updatedBy}
                    </li>
                    <li>
                      <Activity size={12} aria-hidden="true" />
                      Dipakai oleh: {count > 0 ? <span className="text-strong">{count} audit</span> : <span className="usage-none">Tidak dipakai audit</span>}
                    </li>
                  </ul>
                </div>
                <div className="prompt-card-actions">
                  <Link className="btn btn-dark" to={`/prompts/${p.id}`} aria-label={`Edit ${p.id}`}>
                    <Pencil size={16} aria-hidden="true" />
                    Edit
                  </Link>
                  <Link className="btn btn-secondary" to={`/riwayat/prompt/${p.id}`} aria-label={`Riwayat ${p.id}`}>
                    <History size={16} aria-hidden="true" />
                    Riwayat
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </Page>
  );
}
