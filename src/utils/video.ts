import type { PortfolioItem } from '../data/portfolio';

export type VideoSourceType = 'youtube' | 'vimeo' | 'direct' | 'none';

export interface ParsedVideoSource {
  type: VideoSourceType;
  src: string;
}

/**
 * Parses a YouTube, Vimeo, or direct video URL (MP4/WebM/MOV/blob)
 * so the portfolio lightbox can play real uploaded or linked videos.
 */
export function parseVideoSource(rawUrl: string): ParsedVideoSource {
  const url = rawUrl.trim();
  if (!url) {
    return { type: 'none', src: '' };
  }

  // Local blob or data URL from instant file preview
  if (url.startsWith('blob:') || url.startsWith('data:video/')) {
    return { type: 'direct', src: url };
  }

  // YouTube formats: watch?v=, youtu.be/, shorts/, embed/
  const ytPatterns = [
    /(?:youtube\.com\/watch\?.*v=)([a-zA-Z0-9_-]{11})/,
    /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
  ];
  for (const pattern of ytPatterns) {
    const match = url.match(pattern);
    if (match?.[1]) {
      return {
        type: 'youtube',
        src: `https://www.youtube.com/embed/${match[1]}?autoplay=1&rel=0&modestbranding=1`,
      };
    }
  }

  // Vimeo formats: vimeo.com/123456789, player.vimeo.com/video/123456789
  const vimeoMatch = url.match(/(?:vimeo\.com\/(?:video\/)?)(\d+)/);
  if (vimeoMatch?.[1]) {
    return {
      type: 'vimeo',
      src: `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`,
    };
  }

  // Direct video URL
  if (/\.(mp4|webm|mov|m4v|ogv)(\?.*)?$/i.test(url) || url.startsWith('/')) {
    return { type: 'direct', src: url };
  }

  return { type: 'direct', src: url };
}

/**
 * Generates clean TypeScript array code so Nazar Muhammad can paste
 * updated portfolio entries permanently into src/data/portfolio.ts.
 */
export function generatePortfolioTsCode(items: PortfolioItem[]): string {
  const sanitized = items.map((item) => ({
    ...item,
    // Strip ephemeral blob URLs so exported code only references permanent paths/URLs
    videoUrl: item.videoUrl.startsWith('blob:') ? '' : item.videoUrl,
  }));
  return `export const DEFAULT_PORTFOLIO_ITEMS: PortfolioItem[] = ${JSON.stringify(sanitized, null, 2)};`;
}

/**
 * Validates that a user-entered URL is a safe http(s), relative, or blob URL.
 */
export function isSafeMediaUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed) return true;
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return true;
  if (trimmed.startsWith('blob:')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}
