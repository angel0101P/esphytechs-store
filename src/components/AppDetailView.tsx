import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  BarChart3,
  Check,
  Clock,
  Download,
  HardDrive,
  Laptop,
  Mail,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  Users,
  Wallet,
  WifiOff,
} from 'lucide-react';
import { STORE_CONFIG, type FeatureIconName, type StoreApp } from '../data/apps';
import { useGitHubRelease } from '../hooks/useGitHubRelease';
import { AppIcon } from './AppIcon';
import { ReleaseNotes } from './ReleaseNotes';
import { ScreenshotCarousel } from './ScreenshotCarousel';
import { SmartScreenNotice } from './SmartScreenNotice';

interface AppDetailViewProps {
  app: StoreApp;
}

const FEATURE_ICONS: Record<FeatureIconName, typeof Users> = {
  users: Users,
  wallet: Wallet,
  shield: ShieldCheck,
  barChart: BarChart3,
  clock: Clock,
  wifiOff: WifiOff,
};

export function AppDetailView({ app }: AppDetailViewProps) {
  const { release, loading, refresh } = useGitHubRelease(
    app.github,
    app.fallbackRelease
  );
  const [downloadStarted, setDownloadStarted] = useState(false);

  const isAvailable = app.status === 'available';

  useEffect(() => {
    document.title = `${app.name} — ${STORE_CONFIG.brandName}`;
  }, [app.name]);

  const handleDirectDownload = () => {
    const isDirectFile = /\.(zip|exe)$/i.test(release.downloadUrl);
    const link = document.createElement('a');
    link.href = release.downloadUrl;
    if (isDirectFile) {
      link.download = release.fileName;
    } else {
      link.target = '_blank';
    }
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setDownloadStarted(true);
    window.setTimeout(() => {
      setDownloadStarted(false);
    }, 3500);
  };

  return (
    <article className="space-y-10 sm:space-y-12">
      {/* Back to Catalog */}
      <div>
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full border border-slate-800/80 bg-[#111827] px-4 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-blue-500/50 hover:text-white sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Volver al catálogo</span>
        </Link>
      </div>

      {/* Play Store style Hero / Header */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-800/80 bg-[#111827] p-6 sm:p-9">
        {/* Subtle electric blue ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-blue-600/15 blur-3xl"
        />

        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-7">
          <AppIcon src={app.iconUrl} name={app.name} size="lg" />

          <div className="min-w-0 flex-1">
            {/* Title & Status Badge */}
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {app.name}
              </h1>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider ${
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

            <p className="mt-1 text-sm font-medium text-blue-400 sm:text-base">
              {app.developer} · {app.category}
            </p>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              {app.tagline}
            </p>

            {/* Platform tags */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {app.platforms.map((platform) => {
                const isWindows = platform.id === 'windows';
                return (
                  <span
                    key={platform.id}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${
                      platform.available
                        ? 'border-slate-700/90 bg-slate-800/70 text-slate-100'
                        : 'border-slate-800 bg-slate-900/60 text-slate-500'
                    }`}
                  >
                    {isWindows ? (
                      <Laptop
                        className={`h-3.5 w-3.5 ${
                          platform.available ? 'text-blue-400' : 'text-slate-500'
                        }`}
                        aria-hidden="true"
                      />
                    ) : (
                      <Smartphone className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                    )}
                    <span>
                      {platform.label}
                      {platform.note ? ` · ${platform.note}` : ''}
                    </span>
                  </span>
                );
              })}
            </div>

            {/* Play Store metadata strip */}
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-slate-800/80 py-4">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                  Versión actual
                </p>
                <p className="mt-0.5 text-sm font-semibold text-white">
                  {loading ? (
                    <span className="inline-block h-4 w-16 animate-pulse rounded bg-slate-800 align-middle" />
                  ) : (
                    release.version
                  )}
                </p>
              </div>

              <div className="h-7 w-px bg-slate-800" aria-hidden="true" />

              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                  Tamaño
                </p>
                <p className="mt-0.5 text-sm font-semibold text-white">
                  {loading ? (
                    <span className="inline-block h-4 w-16 animate-pulse rounded bg-slate-800 align-middle" />
                  ) : (
                    release.sizeFormatted
                  )}
                </p>
              </div>

              <div className="h-7 w-px bg-slate-800" aria-hidden="true" />

              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                  Sistema
                </p>
                <p className="mt-0.5 text-sm font-semibold text-white">
                  {app.requirements.os}
                </p>
              </div>

              <div className="hidden h-7 w-px bg-slate-800 sm:block" aria-hidden="true" />

              <div className="hidden sm:block">
                <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                  Formato
                </p>
                <p className="mt-0.5 flex items-center gap-1 text-sm font-semibold text-slate-200">
                  <ShieldCheck className="h-4 w-4 text-blue-400" aria-hidden="true" />
                  Portable (.zip)
                </p>
              </div>
            </div>

            {/* Primary Download Action */}
            {isAvailable ? (
              <>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleDirectDownload}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all hover:bg-blue-500 active:scale-[0.99] sm:w-auto"
                  >
                    {downloadStarted ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>Iniciando descarga...</span>
                      </>
                    ) : (
                      <>
                        <Download className="h-4 w-4" aria-hidden="true" />
                        <span>Descargar para Windows</span>
                      </>
                    )}
                  </button>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-[#0B0F17]/80 px-3 py-1 text-xs font-medium text-slate-300">
                    <span>Portable (.zip)</span>
                    <span className="text-slate-600">·</span>
                    <span className="text-slate-400">{release.sizeFormatted}</span>
                  </span>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-slate-400">
                  Descarga el archivo{' '}
                  <code className="rounded bg-slate-800/90 px-1.5 py-0.5 text-[11px] text-blue-300">
                    .zip
                  </code>
                  , descomprímelo y abre{' '}
                  <code className="rounded bg-slate-800/90 px-1.5 py-0.5 text-[11px] text-slate-200">
                    GymManager.exe
                  </code>
                  . No requiere instalación.
                </p>

                {/* Collapsible Windows SmartScreen helper */}
                <SmartScreenNotice />
              </>
            ) : (
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={STORE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-blue-500/40 bg-blue-500/15 px-7 py-3.5 text-sm font-semibold text-blue-200 transition-all hover:bg-blue-600 hover:text-white sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Solicitar acceso anticipado</span>
                </a>
                <span className="text-xs text-slate-500">
                  Lanzamiento en preparación por {app.developer}
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Horizontal Screenshots Carousel */}
      <ScreenshotCarousel screenshots={app.screenshots} />

      {/* What's New (GitHub Release Notes) */}
      <ReleaseNotes release={release} loading={loading} onRefresh={refresh} />

      {/* Main Features */}
      {app.features.length > 0 && (
        <section aria-labelledby="features-heading" className="space-y-5">
          <div>
            <h2
              id="features-heading"
              className="text-lg font-semibold tracking-tight text-white sm:text-xl"
            >
              Características principales
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Diseñada por {app.developer} para ofrecer velocidad, control y estabilidad.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {app.features.map((feature) => {
              const Icon = FEATURE_ICONS[feature.icon];
              return (
                <div
                  key={feature.title}
                  className="group rounded-2xl border border-slate-800/80 bg-[#111827] p-5 transition-colors hover:border-blue-500/50"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-[#0B0F17] text-blue-400 transition-colors group-hover:border-blue-500/40">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* About, Developer Contact & Requirements */}
      <section
        aria-labelledby="about-heading"
        className="grid gap-6 rounded-3xl border border-slate-800/80 bg-[#111827] p-5 sm:grid-cols-3 sm:p-7"
      >
        <div className="space-y-4 sm:col-span-2">
          <div>
            <h2
              id="about-heading"
              className="text-lg font-semibold tracking-tight text-white"
            >
              Acerca de {app.name}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
              {app.description}
            </p>
          </div>

          <div className="border-t border-slate-800/80 pt-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Información del desarrollador
            </h3>
            <div className="mt-2.5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              <span className="font-medium text-slate-200">{app.developer}</span>
              <a
                href={`mailto:${STORE_CONFIG.email}`}
                className="inline-flex items-center gap-1.5 text-blue-400 transition-colors hover:text-blue-300"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{STORE_CONFIG.email}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="space-y-3 border-t border-slate-800/80 pt-4 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
          <h3 className="text-sm font-semibold text-white">Requisitos mínimos</h3>
          <dl className="space-y-2.5 text-xs sm:text-sm">
            <div className="flex items-center justify-between gap-2">
              <dt className="text-slate-500">Sistema operativo</dt>
              <dd className="font-medium text-slate-200">{app.requirements.os}</dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="text-slate-500">Arquitectura</dt>
              <dd className="font-medium text-slate-200">
                {app.requirements.architecture}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="flex items-center gap-1.5 text-slate-500">
                <HardDrive className="h-3.5 w-3.5" aria-hidden="true" />
                Espacio
              </dt>
              <dd className="font-medium text-slate-200">
                {app.requirements.storage}
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </article>
  );
}
