import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bookmark, LayoutDashboard, RefreshCcw, X } from 'lucide-react';
import { Button } from '../common/Button';
import { ResetDataModal } from './ResetDataModal';

/** Menu aktif ditentukan dari rute, termasuk halaman riwayat. */
export function activeSection(pathname: string): 'prompts' | 'crm-pages' {
  return pathname.startsWith('/prompts') || pathname.startsWith('/riwayat/prompt') ? 'prompts' : 'crm-pages';
}

const GROUPS = [
  { label: 'Company', items: [{ key: 'crm-pages', label: 'CRM Pages', Icon: LayoutDashboard }] },
  { label: 'Active Agent', items: [{ key: 'prompts', label: 'Saved Prompt', Icon: Bookmark }] },
] as const;

export function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { pathname } = useLocation();
  const [resetOpen, setResetOpen] = useState(false);
  const section = activeSection(pathname);

  return (
    <aside className={`sidebar ${open ? 'is-open' : ''}`} aria-label="Navigasi utama">
      <div className="sidebar-header">
        <div className="sidebar-brand">
          <span className="sidebar-logo">AutoAudit</span>
          <span className="sidebar-note">Tiruan untuk Worksheet 12</span>
        </div>
        <Button variant="secondary" className="sidebar-close icon-button" aria-label="Tutup menu" onClick={onClose} icon={<X size={20} aria-hidden="true" />} />
      </div>

      <nav className="sidebar-nav">
        {GROUPS.map((group) => (
          <div key={group.label} className="nav-group">
            <p className="nav-group-label">{group.label}</p>
            {group.items.map(({ key, label, Icon }) => (
              <Link
                key={key}
                to={`/${key}`}
                className={`nav-item ${section === key ? 'is-active' : ''}`}
                aria-current={section === key ? 'page' : undefined}
              >
                <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                {label}
              </Link>
            ))}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button type="button" className="nav-item" onClick={() => setResetOpen(true)}>
          <RefreshCcw size={20} strokeWidth={1.5} aria-hidden="true" />
          Atur ulang data contoh
        </button>
      </div>

      {resetOpen && <ResetDataModal onClose={() => setResetOpen(false)} onDone={onClose} />}
    </aside>
  );
}
