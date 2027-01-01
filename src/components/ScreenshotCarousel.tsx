import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import type { AppScreenshot } from '../data/apps';

interface ScreenshotCarouselProps {
  screenshots: AppScreenshot[];
}

export function ScreenshotCarousel({ screenshots }: ScreenshotCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const scrollByAmount = (direction: 'left' | 'right') => {
    const container = scrollRef.current;
    if (!container) return;
    const offset = Math.round(container.clientWidth * 0.72);
    container.scrollBy({
      left: direction === 'left' ? -offset : offset,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % screenshots.length
        );
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + screenshots.length) % screenshots.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, screenshots.length]);

  if (screenshots.length === 0) return null;

  return (
    <section aria-labelledby="screenshots-heading" className="space-y-4">
      <div className="flex items-center justify-between">
        <h2
          id="screenshots-heading"
          className="text-lg font-semibold tracking-tight text-white sm:text-xl"
        >
          Capturas de pantalla
        </h2>

        <div className="hidden items-center gap-2 sm:flex">
          <button
            type="button"
            onClick={() => scrollByAmount('left')}
            aria-label="Desplazar capturas a la izquierda"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-slate-800/80 bg-[#111827] text-slate-300 transition-colors hover:border-blue-500/50 hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount('right')}
            aria-label="Desplazar capturas a la derecha"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-slate-800/80 bg-[#111827] text-slate-300 transition-colors hover:border-blue-500/50 hover:text-white"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="store-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3"
      >
        {screenshots.map((shot, idx) => (
          <figure
            key={shot.src}
            className="group relative w-[85vw] max-w-[440px] shrink-0 snap-start sm:w-[420px]"
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="relative block w-full cursor-pointer overflow-hidden rounded-2xl border border-slate-800/80 bg-[#111827] text-left transition-all duration-200 hover:border-blue-500/50 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            >
              <div className="flex aspect-video w-full items-center justify-center overflow-hidden bg-[#0B0F17]">
                <img
                  src={shot.src}
                  alt={shot.alt}
                  loading="lazy"
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <span className="pointer-events-none absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-slate-700/70 bg-[#0B0F17]/80 text-slate-300 opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                <Maximize2 className="h-3.5 w-3.5" />
              </span>
            </button>
            <figcaption className="mt-2 px-1 text-xs text-slate-400">
              {shot.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Lightbox modal */}
      {selectedIndex !== null && screenshots[selectedIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={screenshots[selectedIndex].caption}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 backdrop-blur-md sm:p-6"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-6xl overflow-hidden rounded-2xl border border-slate-800 bg-[#0B0F17] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-slate-100">
                  {screenshots[selectedIndex].caption}
                </p>
                <p className="text-[11px] text-slate-500">
                  {selectedIndex + 1} de {screenshots.length}
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                {screenshots.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex(
                          (selectedIndex - 1 + screenshots.length) %
                            screenshots.length
                        )
                      }
                      aria-label="Captura anterior"
                      className="cursor-pointer rounded-full p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex(
                          (selectedIndex + 1) % screenshots.length
                        )
                      }
                      aria-label="Captura siguiente"
                      className="cursor-pointer rounded-full p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Cerrar vista previa"
                  className="cursor-pointer rounded-full p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="flex items-center justify-center bg-[#0B0F17] p-2 sm:p-4">
              <img
                src={screenshots[selectedIndex].src}
                alt={screenshots[selectedIndex].alt}
                className="max-h-[82vh] w-full rounded-xl object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
