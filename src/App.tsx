import { useEffect, useMemo, useState } from 'react';
import {
  Link,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from 'react-router-dom';
import { ArrowLeft, Mail, MessageCircle, SearchX } from 'lucide-react';
import { STORE_APPS, STORE_CONFIG } from './data/apps';
import { AppCatalogView } from './components/AppCatalogView';
import { AppDetailView } from './components/AppDetailView';
import { Navbar } from './components/Navbar';

function AppDetailRoute() {
  const { slug } = useParams<{ slug: string }>();

  const app = useMemo(
    () => STORE_APPS.find((item) => item.slug === slug) ?? null,
    [slug]
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    if (!app) {
      document.title = `Aplicación no encontrada — ${STORE_CONFIG.brandName}`;
    }
  }, [app]);

  if (!app) {
    return (
      <section className="flex flex-col items-center justify-center rounded-3xl border border-slate-800/80 bg-[#111827] px-6 py-20 text-center">
        <SearchX className="h-10 w-10 text-slate-600" aria-hidden="true" />
        <h1 className="mt-4 text-xl font-semibold text-white">
          Aplicación no encontrada
        </h1>
        <p className="mt-1.5 max-w-md text-sm text-slate-400">
          La aplicación que buscas no existe o el enlace ya no está disponible.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Volver al catálogo</span>
        </Link>
      </section>
    );
  }

  return <AppDetailView app={app} />;
}

export function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const trimmedQuery = searchQuery.trim().toLowerCase();

  const filteredApps = useMemo(() => {
    if (!trimmedQuery) return STORE_APPS;
    return STORE_APPS.filter((app) => {
      const searchable = [
        app.name,
        app.developer,
        app.category,
        app.tagline,
        app.description,
        app.status === 'available' ? 'disponible' : 'proximamente próximamente',
        ...app.platforms.map((p) => p.label),
      ]
        .join(' ')
        .toLowerCase();
      return searchable.includes(trimmedQuery);
    });
  }, [trimmedQuery]);

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    if (value.trim() && location.pathname !== '/') {
      navigate('/');
    }
  };

  const handleLogoClick = () => {
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#0B0F17] text-slate-100">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        onLogoClick={handleLogoClick}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
        <Routes>
          <Route
            path="/"
            element={
              <AppCatalogView
                apps={filteredApps}
                searchQuery={searchQuery}
                onClearSearch={() => setSearchQuery('')}
              />
            }
          />
          <Route path="/app/:slug" element={<AppDetailRoute />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <footer className="mt-12 border-t border-slate-800/70 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-500 sm:flex-row sm:px-6">
          <div className="flex items-center gap-2.5">
            <img
              src={STORE_CONFIG.logoUrl}
              alt={STORE_CONFIG.companyName}
              className="h-6 w-6 rounded-lg border border-slate-800 object-cover"
            />
            <p>
              © {new Date().getFullYear()} {STORE_CONFIG.companyName}. Todos los
              derechos reservados.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <a
              href={`mailto:${STORE_CONFIG.email}`}
              className="inline-flex items-center gap-1.5 text-slate-400 transition-colors hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
              <span>{STORE_CONFIG.email}</span>
            </a>
            <a
              href={STORE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-400 transition-colors hover:text-white"
            >
              <MessageCircle className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
              <span>Soporte por WhatsApp</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
