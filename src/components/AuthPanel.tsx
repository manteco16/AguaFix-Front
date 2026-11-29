import { FormEvent, useState } from 'react';

import { login, register } from '../api';
import type { User } from '../types';

interface AuthPanelProps {
  onAuth: (user: User) => void;
}

type Mode = 'login' | 'register';

export function AuthPanel({ onAuth }: AuthPanelProps) {
  const [mode, setMode] = useState<Mode>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      const user =
        mode === 'login'
          ? await login(email, password)
          : await register({
              name,
              email,
              password,
              isNotificationEnabled: true,
            });

      onAuth(user);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Ocurrió un error inesperado',
      );
    } finally {
      setLoading(false);
    }
  }

  function switchMode(nextMode: Mode) {
    setMode(nextMode);
    setError('');
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-brand">
          <span className="brand-icon" aria-hidden="true">
            💧
          </span>
          <h1>AguaFix</h1>
          <p>Reporta fugas de agua en tu comunidad</p>
        </div>

        <div className="auth-tabs" role="group" aria-label="Tipo de acceso">
          <button
            type="button"
            className={mode === 'login' ? 'active' : ''}
            aria-pressed={mode === 'login'}
            onClick={() => switchMode('login')}
          >
            Iniciar sesión
          </button>
          <button
            type="button"
            className={mode === 'register' ? 'active' : ''}
            aria-pressed={mode === 'register'}
            onClick={() => switchMode('register')}
          >
            Registrarme
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="form"
          aria-busy={loading}
        >
          {mode === 'register' && (
            <label>
              Nombre
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Tu nombre"
                autoComplete="name"
                required
              />
            </label>
          )}

          <label>
            Correo electrónico
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="correo@ejemplo.com"
              autoComplete="email"
              required
            />
          </label>

          <label>
            Contraseña
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Mínimo 6 caracteres"
              autoComplete={
                mode === 'login' ? 'current-password' : 'new-password'
              }
              minLength={6}
              required
            />
          </label>

          {error && (
            <p className="alert error" role="alert">
              {error}
            </p>
          )}

          <button type="submit" className="primary" disabled={loading}>
            {loading
              ? 'Procesando...'
              : mode === 'login'
                ? 'Entrar'
                : 'Crear cuenta'}
          </button>
        </form>

        <p className="auth-help">
          {mode === 'login'
            ? '¿No tienes cuenta? Usa la pestaña "Registrarme".'
            : 'Tu contraseña se guarda cifrada con bcrypt.'}
        </p>
      </div>
    </div>
  );
}
