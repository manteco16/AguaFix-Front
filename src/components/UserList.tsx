import { useEffect, useState } from 'react';

import { getUsers } from '../api';
import type { User } from '../types';

export function UserList() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function loadUsers() {
      try {
        const data = await getUsers();
        if (active) {
          setUsers(data);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : 'No se pudieron cargar los usuarios',
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void loadUsers();

    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="panel">
      <div className="panel-heading">
        <h2>Usuarios registrados</h2>
        <p>Cuentas creadas en AguaFix (sin mostrar contraseñas).</p>
      </div>

      {loading && (
        <p className="muted" role="status">
          Cargando usuarios...
        </p>
      )}
      {error && (
        <p className="alert error" role="alert">
          {error}
        </p>
      )}

      {!loading && !error && users.length === 0 && (
        <p className="muted">Todavía no hay usuarios registrados.</p>
      )}

      <div className="user-grid">
        {users.map((user) => (
          <article className="user-card" key={user.id}>
            <div className="avatar" aria-hidden="true">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h3>{user.name}</h3>
              <p>{user.email}</p>
              <span
                className={
                  user.isNotificationEnabled
                    ? 'status resolved'
                    : 'status pending'
                }
              >
                {user.isNotificationEnabled
                  ? 'Notificaciones activas'
                  : 'Sin notificaciones'}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
