import { Link } from 'react-router-dom';
import { FileText, Settings2 } from 'lucide-react';
import type { CrmPage } from '../types';
import { useStore } from '../store/StoreContext';
import { clientName, versionsOfPage } from '../store/selectors';
import { DataTable, type Column } from '../components/common/DataTable';
import { EmptyState } from '../components/common/EmptyState';
import { Page } from '../components/layout/Page';
import { formatDateTime, versionLabel } from '../utils/format';

/** PAGE-01 Daftar CRM Pages (gaya tabel CRM Pages AutoAudit, ACUAN-TAMPILAN 4.1). */
export function CrmPagesPage() {
  const { data } = useStore();
  const pages = data.pages.filter((p) => p.clientId === data.selectedClientId);

  const columns: Column<CrmPage>[] = [
    {
      header: 'Page',
      cell: (p) => (
        <div className="page-cell">
          <FileText size={16} className="page-cell-icon" aria-hidden="true" />
          <div className="page-cell-text">
            <Link className="row-link" to={`/crm-pages/${p.id}`}>
              {p.name}
            </Link>
            <span className="page-cell-meta">
              {clientName(data, p.clientId)} <span className="id-chip">ID {p.id}</span>
            </span>
          </div>
        </div>
      ),
    },
    {
      header: 'Versions',
      cell: (p) => {
        const versions = versionsOfPage(data, p.id);
        const published = versions.find((v) => v.status === 'Published');
        return (
          <span className="versions-cell">
            {published ? <span className="text-strong">{versionLabel(published.number)} Published</span> : <span className="text-meta">Tidak ada versi Published</span>}
            <span className="text-meta">{versions.length} versi</span>
          </span>
        );
      },
    },
    {
      header: 'Updated',
      cell: (p) => {
        const latest = versionsOfPage(data, p.id).map((v) => v.updatedAt).sort().pop();
        return latest ? formatDateTime(latest) : '-';
      },
    },
    {
      header: 'Aksi',
      cell: (p) => (
        <Link className="btn btn-secondary btn-sm" to={`/crm-pages/${p.id}`} aria-label={`Kelola versi ${p.name}`}>
          <Settings2 size={14} aria-hidden="true" />
          Kelola Versi
        </Link>
      ),
    },
  ];

  return (
    <Page title="CRM Pages" crumbs={[{ label: 'CRM Pages' }]}>
      {pages.length === 0 ? (
        <EmptyState message="Client ini belum punya CRM Page." />
      ) : (
        <DataTable caption="Daftar CRM Page" columns={columns} rows={pages} rowKey={(p) => p.id} rowHref={(p) => `/crm-pages/${p.id}`} />
      )}
    </Page>
  );
}
