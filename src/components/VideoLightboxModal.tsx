import { useEffect } from 'react';
import { Film, Settings2, X } from 'lucide-react';
import type { PortfolioItem } from '../data/portfolio';
import { isSafeMediaUrl, parseVideoSource } from '../utils/video';

interface VideoLightboxModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
  onEditItem: (itemId: string) => void;
}

export function VideoLightboxModal({
  item,
  onClose,
  onEditItem,
}: VideoLightboxModalProps) {
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  const safeVideoUrl = isSafeMediaUrl(item.videoUrl) ? item.videoUrl : '';
  const parsed = parseVideoSource(safeVideoUrl);
  const isShowreel = item.id === '__showreel__';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505]/95 p-4 backdrop-blur-md sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden border border-[#28231B] bg-[#0B0A08]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#28231B] px-6 py-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#A8A194]">
              <span className="text-[#D4AF37]">{item.category}</span>
              <span aria-hidden="true">·</span>
              <span>{item.format}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{item.duration}</span>
            </div>
            <h3 className="mt-1 truncate font-display text-xl font-semibold text-[#F5F2EB] sm:text-2xl">
              {item.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close viewer"
            className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#28231B] text-[#F5F2EB] transition-colors duration-200 hover:border-[#D4AF37] hover:text-[#D4AF37]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Media Viewport */}
        <div className="relative aspect-video w-full bg-[#050505]">
          {parsed.type === 'youtube' || parsed.type === 'vimeo' ? (
            <iframe
              src={parsed.src}
              title={item.title}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              className="h-full w-full border-0"
            />
          ) : parsed.type === 'direct' ? (
            <video
              src={parsed.src}
              poster={item.thumbnail || undefined}
              controls
              autoPlay
              playsInline
              className="h-full w-full bg-[#050505] object-contain"
            />
          ) : (
            <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
              {item.thumbnail ? (
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover opacity-55"
                />
              ) : (
                <div className="h-full w-full bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.16)_0%,#070707_75%)]" />
              )}

              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#070707]/55 p-6 text-center backdrop-blur-[2px]">
                <Film className="h-10 w-10 text-[#D4AF37]" aria-hidden="true" />
                <p className="mt-4 font-display text-xl text-[#F5F2EB] sm:text-2xl">
                  Preview Placeholder Ready for Your Video
                </p>
                <p className="mt-2 max-w-md text-sm leading-[1.6] text-[#C5BEB2]">
                  {isShowreel
                    ? 'Add your YouTube, Vimeo, or MP4 showreel link in src/data/portfolio.ts to play it right here.'
                    : 'Paste a YouTube, Vimeo, or direct MP4 URL—or upload a local video file—to preview your actual edit in this theater.'}
                </p>
                {!isShowreel && (
                  <button
                    type="button"
                    onClick={() => onEditItem(item.id)}
                    className="mt-6 inline-flex min-h-[44px] items-center gap-2 bg-[#D4AF37] px-6 py-2.5 text-xs font-semibold tracking-[0.06em] text-[#070707] transition-colors duration-200 hover:bg-[#E7C967]"
                  >
                    <Settings2 className="h-4 w-4" aria-hidden="true" />
                    <span>Attach Video Link</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer Info Bar */}
        <div className="flex flex-col justify-between gap-4 border-t border-[#28231B] px-6 py-4 sm:flex-row sm:items-center">
          <p className="max-w-2xl text-sm leading-[1.6] text-[#B8B2A6]">
            {item.description}
          </p>

          {!isShowreel && (
            <button
              type="button"
              onClick={() => onEditItem(item.id)}
              className="inline-flex min-h-[40px] w-fit items-center gap-2 border border-[#28231B] px-4 py-2 text-xs font-semibold text-[#D4AF37] transition-colors duration-200 hover:border-[#D4AF37] whitespace-nowrap shrink-0"
            >
              <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Edit Entry</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
