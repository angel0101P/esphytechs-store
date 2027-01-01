import { Fragment } from 'react';
import { Calendar, RefreshCw, Sparkles } from 'lucide-react';
import type { ReleaseInfo } from '../hooks/useGitHubRelease';

interface ReleaseNotesProps {
  release: ReleaseInfo;
  loading: boolean;
  onRefresh: () => void;
}

function formatDate(isoDate: string | null): string | null {
  if (!isoDate) return null;
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat('es-ES', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

function renderInlineMarkdown(text: string) {
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return tokens.map((token, index) => {
    if (token.startsWith('**') && token.endsWith('**')) {
      return (
        <strong key={index} className="font-medium text-slate-100">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith('`') && token.endsWith('`')) {
      return (
        <code
          key={index}
          className="rounded bg-slate-800 px-1.5 py-0.5 text-xs text-blue-300"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    return <Fragment key={index}>{token}</Fragment>;
  });
}

export function ReleaseNotes({ release, loading, onRefresh }: ReleaseNotesProps) {
  const formattedDate = formatDate(release.publishedAt);
  const lines = release.notes.split(/\r?\n/);

  return (
    <section
      aria-labelledby="whats-new-heading"
      className="rounded-3xl border border-slate-800/80 bg-[#111827] p-5 sm:p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Sparkles className="h-5 w-5 text-blue-400" aria-hidden="true" />
          <h2
            id="whats-new-heading"
            className="text-lg font-semibold tracking-tight text-white sm:text-xl"
          >
            Novedades
          </h2>
          <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-2.5 py-0.5 text-xs font-medium text-blue-300">
            {release.version}
          </span>
        </div>

        <div className="flex items-center gap-3 text-xs text-slate-400">
          {formattedDate && (
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              Actualizado el {formattedDate}
            </span>
          )}
          <button
            type="button"
            onClick={onRefresh}
            disabled={loading}
            title="Comprobar última versión"
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-800 bg-[#0B0F17] px-2.5 py-1 text-xs text-slate-300 transition-colors hover:border-blue-500/50 hover:text-white disabled:opacity-50"
          >
            <RefreshCw
              className={`h-3 w-3 ${loading ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            <span className="hidden sm:inline">Actualizar</span>
          </button>
        </div>
      </div>

      <div className="mt-5 space-y-2.5 text-sm leading-relaxed text-slate-300">
        {lines.map((rawLine, index) => {
          const line = rawLine.trim();
          if (!line) return <div key={index} className="h-1" />;

          if (line.startsWith('### ') || line.startsWith('## ')) {
            const title = line.replace(/^#{2,3}\s+/, '');
            return (
              <h3
                key={index}
                className="pt-2 text-sm font-semibold tracking-tight text-white"
              >
                {title}
              </h3>
            );
          }

          if (line.startsWith('- ') || line.startsWith('* ')) {
            const item = line.slice(2);
            return (
              <div key={index} className="flex items-start gap-2.5 pl-1">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                <p>{renderInlineMarkdown(item)}</p>
              </div>
            );
          }

          return <p key={index}>{renderInlineMarkdown(line)}</p>;
        })}
      </div>
    </section>
  );
}
