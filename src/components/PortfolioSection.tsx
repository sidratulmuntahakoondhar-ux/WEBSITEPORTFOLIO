import { useState } from 'react';
import { Film, Play, Settings2 } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  type PortfolioCategory,
  type PortfolioItem,
} from '../data/portfolio';

interface PortfolioSectionProps {
  items: PortfolioItem[];
  onOpenItem: (item: PortfolioItem) => void;
  onOpenManager: (itemId?: string) => void;
}

/** Bespoke SVG/CSS cinema-timeline preview for the YouTube editorial slot */
function YoutubeEditorialFrame({ title }: { title: string }) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[radial-gradient(ellipse_at_75%_25%,rgba(212,175,55,0.18)_0%,#110F0B_50%,#070707_100%)] p-6 sm:p-8">
      {/* Subtle cinema crop corners */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-4 border border-[#D4AF37]/15" />

      <div className="relative z-10 flex items-center justify-between text-xs font-mono tabular-nums tracking-[0.08em] text-[#9E9789]">
        <span>16:9 · 24 FPS</span>
        <span className="text-[#D4AF37]">TIMELINE PREVIEW</span>
      </div>

      {/* Stylized editing timeline & golden waveform SVG */}
      <svg
        aria-hidden="true"
        viewBox="0 0 640 160"
        className="relative z-10 my-4 h-28 w-full opacity-90"
        fill="none"
      >
        {/* Track guides */}
        <line x1="0" y1="36" x2="640" y2="36" stroke="#28231B" strokeWidth="1" />
        <line x1="0" y1="80" x2="640" y2="80" stroke="#28231B" strokeWidth="1" />
        <line x1="0" y1="124" x2="640" y2="124" stroke="#28231B" strokeWidth="1" />

        {/* Video clip blocks */}
        <rect x="20" y="18" width="140" height="24" rx="2" fill="#D4AF37" fillOpacity="0.18" stroke="#D4AF37" strokeOpacity="0.5" />
        <rect x="168" y="18" width="196" height="24" rx="2" fill="#D4AF37" fillOpacity="0.28" stroke="#D4AF37" strokeOpacity="0.7" />
        <rect x="372" y="18" width="112" height="24" rx="2" fill="#D4AF37" fillOpacity="0.16" stroke="#D4AF37" strokeOpacity="0.45" />
        <rect x="492" y="18" width="128" height="24" rx="2" fill="#D4AF37" fillOpacity="0.22" stroke="#D4AF37" strokeOpacity="0.6" />

        {/* Audio waveform bars */}
        {Array.from({ length: 58 }).map((_, i) => {
          const x = 22 + i * 10.4;
          const height = 10 + Math.abs(Math.sin(i * 0.55) * 28 + Math.cos(i * 0.28) * 14);
          return (
            <rect
              key={i}
              x={x}
              y={80 - height / 2}
              width="3"
              height={height}
              rx="1.5"
              fill={i < 31 ? '#D4AF37' : '#574C37'}
              fillOpacity={i < 31 ? 0.8 : 0.45}
            />
          );
        })}

        {/* Color grade / sound cue strip */}
        <rect x="64" y="114" width="210" height="16" rx="2" fill="#1E1A13" stroke="#9E822A" strokeOpacity="0.55" />
        <rect x="294" y="114" width="268" height="16" rx="2" fill="#1E1A13" stroke="#9E822A" strokeOpacity="0.4" />

        {/* Gold playhead */}
        <line x1="340" y1="6" x2="340" y2="148" stroke="#E7C967" strokeWidth="1.5" />
        <polygon points="334,6 346,6 340,14" fill="#E7C967" />
      </svg>

      <div className="relative z-10 flex items-center justify-between text-xs text-[#B8B2A6]">
        <span className="truncate pr-4">{title}</span>
        <span className="shrink-0 font-mono tabular-nums text-[#D4AF37]">00:06:12:04</span>
      </div>
    </div>
  );
}

interface PortfolioCardProps {
  item: PortfolioItem;
  isFeaturedLayout: boolean;
  onOpen: () => void;
}

function PortfolioCard({ item, isFeaturedLayout, onOpen }: PortfolioCardProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const hasRealVideo = item.videoUrl.trim().length > 0;
  const showImage = item.thumbnail.trim().length > 0 && !imgFailed;

  const spanClasses = isFeaturedLayout
    ? 'md:col-span-2 lg:col-span-2 lg:row-span-1'
    : 'col-span-1';

  const mediaAspectClass = isFeaturedLayout
    ? 'aspect-[16/9]'
    : item.format === '9:16 Vertical'
      ? 'aspect-[4/5] sm:aspect-[16/10]'
      : 'aspect-[16/10]';

  return (
    <article
      className={`group flex flex-col border border-[#28231B] bg-[#0F0E0C] transition-colors duration-200 hover:border-[#D4AF37]/70 ${spanClasses}`}
    >
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Preview ${item.title}`}
        className={`relative w-full overflow-hidden bg-[#0A0908] text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#D4AF37] ${mediaAspectClass}`}
      >
        {showImage ? (
          <img
            src={item.thumbnail}
            alt={item.title}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        ) : item.editorialTheme === 'youtube-timeline' ? (
          <YoutubeEditorialFrame title={item.title} />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.14)_0%,#0A0908_72%)] p-6 text-center">
            <Film className="h-8 w-8 text-[#D4AF37]" aria-hidden="true" />
            <p className="mt-3 font-display text-lg text-[#F5F2EB]">{item.title}</p>
            <p className="mt-1 text-xs text-[#9E9789]">{item.category}</p>
          </div>
        )}

        {/* Measured hover gradient & play button */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#070707]/80 via-[#070707]/20 to-transparent opacity-80 transition-opacity duration-200 group-hover:opacity-95"
        />

        <span
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center"
        >
          <span className="flex h-14 w-14 items-center justify-center border border-[#D4AF37]/80 bg-[#070707]/65 text-[#D4AF37] backdrop-blur-sm transition-all duration-200 group-hover:scale-105 group-hover:bg-[#D4AF37] group-hover:text-[#070707]">
            <Play className="ml-0.5 h-5 w-5 fill-current" />
          </span>
        </span>
      </button>

      {/* Clean unboxed metadata + title */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#A8A194]">
            <span className="text-[#D4AF37]">{item.category}</span>
            <span aria-hidden="true">·</span>
            <span>{item.format}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{item.duration}</span>
          </div>

          <h3 className="mt-2.5 font-display text-xl font-semibold leading-[1.25] text-[#F5F2EB] transition-colors duration-200 group-hover:text-[#E7C967]">
            <button type="button" onClick={onOpen} className="text-left">
              {item.title}
            </button>
          </h3>

          <p className="mt-2.5 line-clamp-2 text-sm leading-[1.65] text-[#B8B2A6]">
            {item.description}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[#28231B] pt-4 text-xs">
          <span className="text-[#9E9789]">
            {hasRealVideo ? 'Video linked' : 'Placeholder preview'}
          </span>
          <button
            type="button"
            onClick={onOpen}
            className="font-semibold tracking-[0.05em] text-[#D4AF37] transition-colors duration-200 hover:text-[#E7C967]"
          >
            {hasRealVideo ? 'Watch video' : 'Preview & link'}
          </button>
        </div>
      </div>
    </article>
  );
}

export function PortfolioSection({
  items,
  onOpenItem,
  onOpenManager,
}: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');

  const filteredItems =
    activeCategory === 'All'
      ? items
      : items.filter((item) => item.category === activeCategory);

  return (
    <section
      id="portfolio"
      className="scroll-mt-20 border-b border-[#28231B] bg-[#070707] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Heading + Manage Trigger */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium tracking-[0.06em] text-[#D4AF37]">
              Selected Showcase
            </p>
            <h2
              className="mt-3 font-display font-semibold leading-[1.1] tracking-[-0.01em] text-[#F5F2EB]"
              style={{
                fontSize: 'clamp(2rem, 3.6vw, 3.1rem)',
                textWrap: 'balance',
              }}
            >
              My Portfolio
            </h2>
            <p className="mt-4 max-w-xl text-[0.98rem] leading-[1.68] text-[#B8B2A6]">
              Explore curated preview frames across social reels, long-form YouTube edits,
              luxury hospitality films, and commercial spots. Replace any placeholder with
              your own video links anytime.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenManager()}
            className="inline-flex min-h-[44px] w-fit items-center gap-2 border border-[#28231B] bg-[#0F0E0C] px-4 py-2.5 text-xs font-semibold tracking-[0.05em] text-[#F5F2EB] transition-colors duration-200 hover:border-[#D4AF37] hover:text-[#D4AF37] whitespace-nowrap shrink-0"
          >
            <Settings2 className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
            <span>Manage Videos</span>
          </button>
        </div>

        {/* Interactive Category Filters */}
        <div
          role="tablist"
          aria-label="Filter portfolio by category"
          className="mt-10 flex flex-wrap items-center gap-2 border-b border-[#28231B] pb-4"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`min-h-[40px] px-4 py-2 text-xs font-semibold tracking-[0.04em] transition-colors duration-200 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[#D4AF37] text-[#070707]'
                    : 'bg-transparent text-[#B8B2A6] hover:bg-[#14120F] hover:text-[#F5F2EB]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        {filteredItems.length === 0 ? (
          <div className="mt-10 border border-[#28231B] bg-[#0F0E0C] p-12 text-center">
            <p className="font-display text-xl text-[#F5F2EB]">
              No videos in {activeCategory} yet
            </p>
            <p className="mt-2 text-sm text-[#B8B2A6]">
              Add a new project or switch back to view all showcase items.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => setActiveCategory('All')}
                className="border border-[#28231B] px-5 py-2.5 text-xs font-semibold text-[#F5F2EB] transition-colors duration-200 hover:border-[#D4AF37]"
              >
                Show All Work
              </button>
              <button
                type="button"
                onClick={() => onOpenManager()}
                className="bg-[#D4AF37] px-5 py-2.5 text-xs font-semibold text-[#070707] transition-colors duration-200 hover:bg-[#E7C967]"
              >
                Add Video Project
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item, idx) => (
              <PortfolioCard
                key={item.id}
                item={item}
                isFeaturedLayout={activeCategory === 'All' && idx === 0 && Boolean(item.featured)}
                onOpen={() => onOpenItem(item)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
