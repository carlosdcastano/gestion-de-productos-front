import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import './AuthPage.css';

function getErrorMessage(err: unknown): string {
  const maybeAxios = err as { response?: { data?: { message?: string | string[] } } };
  const apiMessage = maybeAxios?.response?.data?.message;
  if (Array.isArray(apiMessage)) return apiMessage.join(', ');
  if (apiMessage) return apiMessage;
  return 'Ocurrió un error inesperado. Intenta de nuevo.';
}

function AuthPage() {
  const { login, register } = useAuth();
  const [mode, setMode] = useState<'login' | 'register'>('login');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const isLogin = mode === 'login';

  const switchMode = () => {
    setMode(isLogin ? 'register' : 'login');
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      if (isLogin) {
        await login({ email, password });
      } else {
        await register({ name, email, password });
      }
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="authPage">
      <div className="authCard">
        <span className="authEyebrow">Catálogo</span>
        <h1 className="authTitle">
          {isLogin ? 'Iniciar sesión' : 'Crear cuenta'}
        </h1>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="field">
              <label className="label" htmlFor="name">Nombre</label>
              <input
                id="name"
                className="input"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                minLength={2}
              />
            </div>
          )}

          <div className="field">
            <label className="label" htmlFor="email">Correo</label>
            <input
              id="email"
              className="input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label className="label" htmlFor="password">Contraseña</label>
            <input
              id="password"
              className="input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
            />
          </div>

          <div className="actions">
            <button type="submit" className="btn btnPrimary" disabled={submitting}>
              {submitting
                ? 'Enviando…'
                : isLogin
                  ? 'Entrar'
                  : 'Registrarme'}
            </button>
          </div>

          {error && <p className="error">{error}</p>}
        </form>

        <p className="authSwitch">
          {isLogin ? '¿No tienes cuenta? ' : '¿Ya tienes cuenta? '}
          <button type="button" className="authSwitchBtn" onClick={switchMode}>
            {isLogin ? 'Regístrate' : 'Inicia sesión'}
          </button>
        </p>
      </div>
    </div>
  );
}

export default AuthPage;
