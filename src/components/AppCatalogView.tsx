import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Laptop, SearchX, Smartphone } from 'lucide-react';
import { STORE_CONFIG, type StoreApp } from '../data/apps';
import { AppIcon } from './AppIcon';

interface AppCatalogViewProps {
  apps: StoreApp[];
  searchQuery: string;
  onClearSearch: () => void;
}

export function AppCatalogView({
  apps,
  searchQuery,
  onClearSearch,
}: AppCatalogViewProps) {
  const trimmedQuery = searchQuery.trim();

  useEffect(() => {
    document.title = STORE_CONFIG.brandName;
  }, []);

  return (
    <section className="space-y-6">
      {/* Clean Catalog Header */}
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          {trimmedQuery ? `Resultados para "${trimmedQuery}"` : 'Aplicaciones'}
        </h1>

        {trimmedQuery && (
          <button
            type="button"
            onClick={onClearSearch}
            className="cursor-pointer text-xs font-medium text-blue-400 transition-colors hover:text-blue-300"
          >
            Ver todas
          </button>
        )}
      </div>

      {/* Compact Play Store style App Grid */}
      {apps.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {apps.map((app) => {
            const isAvailable = app.status === 'available';
            const primaryPlatform = app.platforms[0];
            const isWindows = primaryPlatform?.id === 'windows';

            return (
              <Link
                key={app.id}
                to={`/app/${app.slug}`}
                className={`group flex flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 ${
                  isAvailable
                    ? 'border-slate-800/80 bg-[#111827] hover:-translate-y-0.5 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-950/30'
                    : 'border-slate-800/70 bg-[#111827]/70 opacity-85 hover:border-slate-700 hover:opacity-100'
                }`}
              >
                <div>
                  <div className="flex items-start gap-3.5">
                    <AppIcon src={app.iconUrl} name={app.name} size="card" />

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h2 className="truncate text-base font-semibold tracking-tight text-white">
                          {app.name}
                        </h2>
                        <span
                          className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium ${
                            isAvailable
                              ? 'border-blue-500/30 bg-blue-500/10 text-blue-300'
                              : 'border-slate-700/80 bg-slate-800/70 text-slate-400'
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              isAvailable ? 'bg-blue-400' : 'bg-slate-500'
                            }`}
                          />
                          {isAvailable ? 'Disponible' : 'Próximamente'}
                        </span>
                      </div>

                      <p className="mt-0.5 text-xs text-slate-400">
                        {app.category}
                      </p>
                    </div>
                  </div>

                  <p className="mt-3.5 line-clamp-2 text-xs leading-relaxed text-slate-400 sm:text-[13px]">
                    {app.tagline}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-800/80 pt-3">
                  {primaryPlatform && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300">
                      {isWindows ? (
                        <Laptop
                          className="h-3.5 w-3.5 text-blue-400"
                          aria-hidden="true"
                        />
                      ) : (
                        <Smartphone
                          className="h-3.5 w-3.5 text-slate-500"
                          aria-hidden="true"
                        />
                      )}
                      <span className={isAvailable ? 'text-slate-200' : 'text-slate-400'}>
                        {primaryPlatform.label}
                      </span>
                    </span>
                  )}

                  {isAvailable ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-400 transition-colors group-hover:text-blue-300">
                      <span>Descargar</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 transition-colors group-hover:text-slate-300">
                      <span>Próximamente</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-800/80 bg-[#111827]/60 px-6 py-14 text-center">
          <SearchX className="h-9 w-9 text-slate-600" aria-hidden="true" />
          <p className="mt-3 text-sm font-medium text-slate-200">
            No encontramos aplicaciones que coincidan con tu búsqueda.
          </p>
          <button
            type="button"
            onClick={onClearSearch}
            className="mt-4 cursor-pointer rounded-full border border-slate-700 bg-[#111827] px-4 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-blue-500/50 hover:text-white"
          >
            Volver al catálogo
          </button>
        </div>
      )}
    </section>
  );
}
