import { useState } from 'react';

import { AuthPanel } from './components/AuthPanel';
import { ReportForm } from './components/ReportForm';
import { ReportList } from './components/ReportList';
import { UserList } from './components/UserList';
import type { User } from './types';

type Tab = 'reports' | 'new' | 'users';

function readStoredUser(): User | null {
  try {
    const raw = localStorage.getItem('aguafix_user');
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}

export default function App() {
  const [user, setUser] = useState<User | null>(readStoredUser);
  const [tab, setTab] = useState<Tab>('reports');
  const [refreshKey, setRefreshKey] = useState(0);

  function handleAuth(nextUser: User) {
    localStorage.setItem('aguafix_user', JSON.stringify(nextUser));
    setUser(nextUser);
    setTab('reports');
  }

  function handleLogout() {
    localStorage.removeItem('aguafix_user');
    setUser(null);
    setTab('reports');
  }

  if (!user) {
    return <AuthPanel onAuth={handleAuth} />;
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <span className="brand-icon" aria-hidden="true">
            💧
          </span>
          <div>
            <h1>AguaFix</h1>
            <p>Reporte ciudadano de fugas de agua</p>
          </div>
        </div>

        <div className="user-box">
          <span>{user.name}</span>
          <button type="button" onClick={handleLogout}>
            Salir
          </button>
        </div>
      </header>

      <nav className="tabs" aria-label="Secciones">
        <button
          type="button"
          className={tab === 'reports' ? 'active' : ''}
          onClick={() => setTab('reports')}
        >
          Reportes
        </button>
        <button
          type="button"
          className={tab === 'new' ? 'active' : ''}
          onClick={() => setTab('new')}
        >
          Nuevo reporte
        </button>
        <button
          type="button"
          className={tab === 'users' ? 'active' : ''}
          onClick={() => setTab('users')}
        >
          Usuarios
        </button>
      </nav>

      <main className="content">
        {tab === 'reports' && <ReportList refreshKey={refreshKey} />}

        {tab === 'new' && (
          <ReportForm
            onCreated={() => {
              setRefreshKey((current) => current + 1);
              setTab('reports');
            }}
          />
        )}

        {tab === 'users' && <UserList />}
      </main>

      <footer className="footer">
        AguaFix · Proyecto de despliegue en producción
      </footer>
    </div>
  );
}
