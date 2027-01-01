import { useCallback, useEffect, useState } from 'react';
import type { ReleaseFallback } from '../data/apps';

interface GitHubAsset {
  name: string;
  size: number;
  browser_download_url: string;
}

interface GitHubReleaseApiResponse {
  tag_name?: string;
  body?: string;
  published_at?: string;
  html_url?: string;
  assets?: GitHubAsset[];
}

export interface ReleaseInfo {
  version: string;
  notes: string;
  downloadUrl: string;
  fileName: string;
  sizeFormatted: string;
  publishedAt: string | null;
  releasePageUrl: string;
  isFallback: boolean;
}

interface CachedRelease {
  cachedAt: number;
  data: ReleaseInfo;
}

const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutos

export function formatBytesToMB(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '—';
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(1)} MB`;
}

function buildFallbackRelease(
  owner: string | undefined,
  repo: string | undefined,
  fallback: ReleaseFallback
): ReleaseInfo {
  return {
    version: fallback.version,
    notes: fallback.notes,
    downloadUrl: fallback.downloadUrl,
    fileName: fallback.fileName,
    sizeFormatted: fallback.sizeFormatted,
    publishedAt: fallback.publishedAt || null,
    releasePageUrl:
      owner && repo
        ? `https://github.com/${owner}/${repo}/releases/latest`
        : fallback.downloadUrl,
    isFallback: true,
  };
}

export function useGitHubRelease(
  github: { owner: string; repo: string } | undefined,
  fallback: ReleaseFallback
) {
  const owner = github?.owner;
  const repo = github?.repo;
  const cacheKey = owner && repo ? `esphytechs_release_v2_${owner}_${repo}` : null;

  const [release, setRelease] = useState<ReleaseInfo>(() => {
    if (cacheKey) {
      try {
        const raw = sessionStorage.getItem(cacheKey);
        if (raw) {
          const parsed = JSON.parse(raw) as CachedRelease;
          if (Date.now() - parsed.cachedAt < CACHE_TTL_MS && parsed.data) {
            return parsed.data;
          }
        }
      } catch {
        // Ignorar errores de sessionStorage (modo privado o cuota)
      }
    }
    return buildFallbackRelease(owner, repo, fallback);
  });

  const [loading, setLoading] = useState<boolean>(Boolean(owner && repo));
  const [error, setError] = useState<string | null>(null);

  const fetchRelease = useCallback(
    async (bypassCache = false) => {
      if (!owner || !repo || !cacheKey) {
        setRelease(buildFallbackRelease(owner, repo, fallback));
        setLoading(false);
        setError(null);
        return;
      }

      setLoading(true);
      setError(null);

      if (!bypassCache) {
        try {
          const raw = sessionStorage.getItem(cacheKey);
          if (raw) {
            const parsed = JSON.parse(raw) as CachedRelease;
            if (Date.now() - parsed.cachedAt < CACHE_TTL_MS && parsed.data) {
              setRelease(parsed.data);
              setLoading(false);
              return;
            }
          }
        } catch {
          // Continuar con petición a la API
        }
      }

      const controller = new AbortController();

      try {
        const response = await fetch(
          `https://api.github.com/repos/${owner}/${repo}/releases/latest`,
          {
            headers: {
              Accept: 'application/vnd.github+json',
            },
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error(`GitHub API respondió con estado ${response.status}`);
        }

        const data = (await response.json()) as GitHubReleaseApiResponse;
        const assets = Array.isArray(data.assets) ? data.assets : [];
        const zipAsset = assets.find((asset) =>
          asset.name.toLowerCase().endsWith('.zip')
        );
        const exeAsset = assets.find((asset) =>
          asset.name.toLowerCase().endsWith('.exe')
        );
        const selectedAsset = zipAsset ?? exeAsset;

        const nextRelease: ReleaseInfo = {
          version: data.tag_name?.trim() || fallback.version,
          notes: data.body?.trim() || fallback.notes,
          downloadUrl:
            selectedAsset?.browser_download_url || fallback.downloadUrl,
          fileName: selectedAsset?.name || fallback.fileName,
          sizeFormatted: selectedAsset
            ? formatBytesToMB(selectedAsset.size)
            : fallback.sizeFormatted,
          publishedAt: data.published_at || fallback.publishedAt || null,
          releasePageUrl:
            data.html_url || `https://github.com/${owner}/${repo}/releases/latest`,
          isFallback: !selectedAsset,
        };

        setRelease(nextRelease);

        try {
          const payload: CachedRelease = {
            cachedAt: Date.now(),
            data: nextRelease,
          };
          sessionStorage.setItem(cacheKey, JSON.stringify(payload));
        } catch {
          // Ignorar errores al escribir caché
        }
      } catch (err) {
        if ((err as Error).name === 'AbortError') return;
        setError(
          err instanceof Error
            ? err.message
            : 'No se pudo consultar la última versión.'
        );
        setRelease(buildFallbackRelease(owner, repo, fallback));
      } finally {
        setLoading(false);
      }
    },
    [cacheKey, fallback, owner, repo]
  );

  useEffect(() => {
    void fetchRelease(false);
  }, [fetchRelease]);

  return {
    release,
    loading,
    error,
    refresh: () => fetchRelease(true),
  };
}
