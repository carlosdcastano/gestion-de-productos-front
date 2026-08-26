import CategoryPage from './components/Category';
import AuthPage from './components/AuthPage';
import { AuthProvider, useAuth } from './context/AuthContext';
import './components/AuthPage.css';

function AppContent() {
  const { isAuthenticated, loading, user, logout } = useAuth();

  if (loading) {
    return <div className="authPage">Cargando…</div>;
  }

  if (!isAuthenticated) {
    return <AuthPage />;
  }

  return (
    <div>
      <div className="authHeader">
        <span>Hola, {user?.name}</span>
        <button type="button" className="btn btnGhost" onClick={logout}>
          Cerrar sesión
        </button>
      </div>
      <CategoryPage />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
