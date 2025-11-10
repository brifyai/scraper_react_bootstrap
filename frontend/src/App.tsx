import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from '@/components/layout/MainLayout';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import Home from '@/pages/Home';
import Login from '@/pages/Login';
import Dashboard from '@/pages/Dashboard';

// Páginas placeholder para las rutas
const EntitiesPage = () => (
  <DashboardLayout>
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Entidades</h1>
      <p>Página de entidades en construcción...</p>
    </div>
  </DashboardLayout>
);

const MySourcesPage = () => (
  <DashboardLayout>
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Mis Fuentes</h1>
      <p>Página de fuentes en construcción...</p>
    </div>
  </DashboardLayout>
);

const MyArticlesPage = () => (
  <DashboardLayout>
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Mis Artículos</h1>
      <p>Página de artículos en construcción...</p>
    </div>
  </DashboardLayout>
);

const AiSearchPage = () => (
  <DashboardLayout>
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Búsqueda IA</h1>
      <p>Página de búsqueda IA en construcción...</p>
    </div>
  </DashboardLayout>
);

const SettingsPage = () => (
  <DashboardLayout>
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Configuración</h1>
      <p>Página de configuración en construcción...</p>
    </div>
  </DashboardLayout>
);

// Páginas de admin
const AdminOverviewPage = () => (
  <DashboardLayout>
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Panel Administrativo</h1>
      <p>Panel de administración en construcción...</p>
    </div>
  </DashboardLayout>
);

const AdminEntitiesPage = () => (
  <DashboardLayout>
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Admin - Entidades</h1>
      <p>Administración de entidades en construcción...</p>
    </div>
  </DashboardLayout>
);

const AdminUsersPage = () => (
  <DashboardLayout>
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Admin - Usuarios</h1>
      <p>Administración de usuarios en construcción...</p>
    </div>
  </DashboardLayout>
);

const AdminScraperPage = () => (
  <DashboardLayout>
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Admin - Scraper</h1>
      <p>Administración de scraper en construcción...</p>
    </div>
  </DashboardLayout>
);

const AdminSystemPage = () => (
  <DashboardLayout>
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Admin - Sistema</h1>
      <p>Administración del sistema en construcción...</p>
    </div>
  </DashboardLayout>
);

const AdminCachePage = () => (
  <DashboardLayout>
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Admin - Caché</h1>
      <p>Administración de caché en construcción...</p>
    </div>
  </DashboardLayout>
);

const AdminQueuesPage = () => (
  <DashboardLayout>
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Admin - Colas</h1>
      <p>Administración de colas en construcción...</p>
    </div>
  </DashboardLayout>
);

const AdminTokensPage = () => (
  <DashboardLayout>
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Admin - Tokens IA</h1>
      <p>Administración de tokens IA en construcción...</p>
    </div>
  </DashboardLayout>
);

const AdminStatsPage = () => (
  <DashboardLayout>
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Admin - Estadísticas</h1>
      <p>Estadísticas del sistema en construcción...</p>
    </div>
  </DashboardLayout>
);

function App() {
  return (
    <MainLayout>
      <Router>
        <Routes>
          {/* Rutas públicas */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          
          {/* Rutas del dashboard */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/dashboard/entities" element={<EntitiesPage />} />
          <Route path="/dashboard/my-sources" element={<MySourcesPage />} />
          <Route path="/dashboard/my-articles" element={<MyArticlesPage />} />
          <Route path="/dashboard/ai-search" element={<AiSearchPage />} />
          <Route path="/dashboard/settings" element={<SettingsPage />} />
          
          {/* Rutas de administrador */}
          <Route path="/dashboard/admin/overview" element={<AdminOverviewPage />} />
          <Route path="/dashboard/admin/entities" element={<AdminEntitiesPage />} />
          <Route path="/dashboard/admin/users" element={<AdminUsersPage />} />
          <Route path="/dashboard/admin/scraper" element={<AdminScraperPage />} />
          <Route path="/dashboard/admin/system" element={<AdminSystemPage />} />
          <Route path="/dashboard/admin/cache" element={<AdminCachePage />} />
          <Route path="/dashboard/admin/queues" element={<AdminQueuesPage />} />
          <Route path="/dashboard/admin/ai-tokens" element={<AdminTokensPage />} />
          <Route path="/dashboard/admin/stats" element={<AdminStatsPage />} />
          
          {/* Ruta por defecto */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </MainLayout>
  );
}

export default App;
