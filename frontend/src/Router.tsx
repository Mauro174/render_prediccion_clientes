// src/Router.tsx
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import Layout from './layout/layout';
import GestionModelo from './pages/GestionModelo';
import MapaReal from './pages/MapaReal';
import ResumenCaptacion from './components/ResumenCaptacion';
import ResultadosModelo from './pages/ResultadosModelo';
import MapaComparativo from './pages/MapaComparativo';
import VistaLeads from './pages/VistaLeads';
import Login from './pages/Login';

function ProtectedRoute() {
  const isAuthed = !!localStorage.getItem('auth');
  return isAuthed ? <Outlet /> : <Navigate to="/login" replace />;
}

export default function RouterApp() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<Layout />}>
            <Route index element={<GestionModelo />} />
            <Route path="gestion-modelo" element={<GestionModelo />} />
            <Route path="mapa-real" element={<MapaReal />} />
            <Route path="resumen" element={<ResumenCaptacion />} />
            <Route path="resultados" element={<ResultadosModelo />} />
            <Route path="mapa-comparativo" element={<MapaComparativo />} />
            <Route path="vista-leads" element={<VistaLeads />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
