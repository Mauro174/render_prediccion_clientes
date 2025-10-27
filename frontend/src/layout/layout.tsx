// src/layout/Layout.tsx
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import './Layout.css';

export default function Layout() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    // Elimina el token del localStorage
    localStorage.removeItem('auth');
    // Redirige al login
    navigate('/login', { replace: true });
  };

  return (
    <div className="layout">
      <aside className="sidebar">
        <h1 className="sidebar-title">📊 Captación</h1>
        <nav className="nav">
          <Link
            to="/resultados"
            className={pathname === '/resultados' ? 'active' : ''}
          >
            📈 Resultados
          </Link>
          <Link
            to="/mapa-comparativo"
            className={pathname === '/mapa-comparativo' ? 'active' : ''}
          >
            🔍 Mapa Comparativo
          </Link>
          <Link
            to="/gestion-modelo"
            className={pathname === '/gestion-modelo' ? 'active' : ''}
          >
            ⚙️ Gestión del Modelo
          </Link>
          <Link
            to="/vista-leads"
            className={pathname === '/vista-leads' ? 'active' : ''}
          >
            🧾 Vista de Leads
          </Link>

          <button onClick={handleLogout}>🚪 Cerrar Sesión</button>
        </nav>
      </aside>

      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}
