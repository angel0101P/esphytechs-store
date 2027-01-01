import { useState } from 'react';
import { ChevronDown, ShieldAlert } from 'lucide-react';

export function SmartScreenNotice() {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-4 max-w-xl rounded-2xl border border-slate-800/80 bg-[#0B0F17]/70 transition-colors hover:border-slate-700/80">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left"
      >
        <span className="flex items-center gap-2.5 text-xs font-medium text-slate-300 sm:text-sm">
          <ShieldAlert
            className="h-4 w-4 shrink-0 text-blue-400"
            aria-hidden="true"
          />
          <span>¿Windows mostró un aviso de SmartScreen al abrir GymManager.exe?</span>
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div className="border-t border-slate-800/80 px-4 pb-4 pt-3 text-xs leading-relaxed text-slate-400 sm:text-sm">
          <p className="mb-2.5 text-slate-300">
            Al descomprimir el archivo{' '}
            <code className="rounded bg-slate-800 px-1.5 py-0.5 text-xs text-blue-300">
              .zip
            </code>{' '}
            y abrir{' '}
            <code className="rounded bg-slate-800 px-1.5 py-0.5 text-xs text-blue-300">
              GymManager.exe
            </code>{' '}
            por primera vez, si Windows muestra &ldquo;Protegió su PC&rdquo;:
          </p>
          <ol className="list-decimal space-y-1.5 pl-4 marker:text-blue-400">
            <li>
              Haz clic en <span className="font-medium text-white">Más información</span>.
            </li>
            <li>
              Presiona{' '}
              <span className="font-medium text-white">Ejecutar de todas formas</span>{' '}
              para abrir la aplicación directamente.
            </li>
          </ol>
        </div>
      )}
    </div>
  );
}
