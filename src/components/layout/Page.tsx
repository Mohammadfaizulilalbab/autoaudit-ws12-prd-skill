import type { ChangeEvent, ReactNode } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Menu } from 'lucide-react';
import { useStore } from '../../store/StoreContext';
import { Button } from '../common/Button';
import { useOpenDrawer } from './Layout';
import { activeSection } from './Sidebar';

export interface Crumb {
  label: string;
  to?: string;
}

interface PageProps {
  title: string;
  crumbs: Crumb[];
  children: ReactNode;
}

/** Top bar AutoAudit (judul, panah kembali, pemilih client "Companies", profil) + breadcrumb + area konten. */
export function Page({ title, crumbs, children }: PageProps) {
  const openDrawer = useOpenDrawer();
  const { data, commit } = useStore();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  // Panah kembali menuju tingkat breadcrumb terdekat yang punya tautan.
  const back = [...crumbs].reverse().find((c) => c.to);

  const changeClient = (e: ChangeEvent<HTMLSelectElement>) => {
    if (commit({ ...data, selectedClientId: e.target.value })) navigate(`/${activeSection(pathname)}`);
  };

  return (
    <>
      <header className="topbar">
        <Button variant="secondary" className="menu-button icon-button" aria-label="Buka menu" onClick={openDrawer} icon={<Menu size={20} aria-hidden="true" />} />
        {back && (
          <Link className="back-button" to={back.to!} aria-label={`Kembali ke ${back.label}`}>
            <ArrowLeft size={20} aria-hidden="true" />
          </Link>
        )}
        <h1 className="topbar-title">{title}</h1>
        <div className="topbar-company">
          <label htmlFor="client-select">Companies</label>
          <select id="client-select" className="select" value={data.selectedClientId} onChange={changeClient}>
            {data.clients.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div className="profile-pill">
          <span className="avatar" role="img" aria-label="Pengguna aktif: Raka Pradipta (System Implementor)">
            RP
          </span>
          <span className="profile-text" aria-hidden="true">
            <span className="profile-name">Raka</span>
            <span className="profile-role">System Implementor</span>
          </span>
        </div>
      </header>
      <div className="content">
        {crumbs.length > 1 && (
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <ol>
              {crumbs.map((c) => (
                <li key={c.label}>{c.to ? <Link to={c.to}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>
              ))}
            </ol>
          </nav>
        )}
        {children}
      </div>
    </>
  );
}
