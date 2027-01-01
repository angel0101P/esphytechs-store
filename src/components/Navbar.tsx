import { Link } from 'react-router-dom';
import { MessageCircle, Search, X } from 'lucide-react';
import { STORE_CONFIG } from '../data/apps';

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onLogoClick: () => void;
}

export function Navbar({
  searchQuery,
  onSearchChange,
  onLogoClick,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#0B0F17]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        {/* Brand */}
        <Link
          to="/"
          onClick={onLogoClick}
          className="group flex shrink-0 items-center gap-2.5 text-left focus:outline-none"
        >
          <span className="flex h-9 w-9 overflow-hidden rounded-xl border border-slate-800 bg-[#111827] shadow-inner transition-colors group-hover:border-blue-500/60">
            <img
              src={STORE_CONFIG.logoUrl}
              alt={STORE_CONFIG.companyName}
              className="h-full w-full object-cover"
            />
          </span>
          <div className="flex flex-col leading-none">
            <span className="text-base font-bold tracking-tight text-white">
              {STORE_CONFIG.brandName}
            </span>
            <span className="hidden text-[11px] font-medium text-slate-400 sm:inline">
              Software oficial
            </span>
          </div>
        </Link>

        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Buscar aplicaciones..."
            aria-label="Buscar aplicaciones"
            className="w-full rounded-full border border-slate-800/90 bg-[#111827] py-2 pl-10 pr-9 text-sm text-slate-100 placeholder:text-slate-500 transition-colors focus:border-blue-500/60 focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Limpiar búsqueda"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Discreet WhatsApp Support Button */}
        <a
          href={STORE_CONFIG.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-800/90 bg-[#111827] px-3.5 py-2 text-xs font-medium text-slate-300 transition-all hover:border-blue-500/50 hover:text-white sm:text-sm"
        >
          <MessageCircle className="h-4 w-4 text-blue-400" aria-hidden="true" />
          <span className="hidden sm:inline">Soporte</span>
        </a>
      </div>
    </header>
  );
}
