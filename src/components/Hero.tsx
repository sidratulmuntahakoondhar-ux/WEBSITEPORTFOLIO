import { useState } from 'react';
import { ArrowDownRight, Play } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolio';

interface HeroProps {
  onOpenShowreel: () => void;
}

export function Hero({ onOpenShowreel }: HeroProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="top"
      className="relative flex min-h-[92vh] w-full items-center overflow-hidden bg-[#070707] pt-24 pb-16 lg:min-h-screen lg:pt-28 lg:pb-20"
    >
      {/* Full-bleed cinematic studio backdrop */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        {!imgFailed ? (
          <img
            src={SITE_CONFIG.heroBackgroundImage}
            alt="Luxury dark color grading and video editing studio"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-center opacity-70 animate-ken-burns"
          />
        ) : (
          <div className="h-full w-full bg-[radial-gradient(ellipse_at_70%_40%,rgba(212,175,55,0.16)_0%,rgba(15,14,12,0.95)_52%,#070707_100%)]" />
        )}

        {/* Measured cinema scrims for WCAG AA contrast across every frame */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#070707]/95 via-[#070707]/75 to-[#070707]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070707] via-transparent to-[#070707]/50" />
        <div className="film-grain absolute inset-0 opacity-45" />
      </div>

      {/* Subtle architectural frame lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none mx-auto hidden max-w-7xl lg:block"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-end gap-12 px-6 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-8">
          {/* Quiet unboxed kicker */}
          <p className="text-sm font-medium tracking-[0.06em] text-[#D4AF37]">
            {SITE_CONFIG.role}
          </p>

          {/* Main editorial display heading */}
          <h1
            className="mt-4 font-display font-semibold leading-[1.03] tracking-[-0.015em] text-[#F5F2EB]"
            style={{
              fontSize: 'clamp(2.75rem, 6.2vw, 5.25rem)',
              textWrap: 'balance',
            }}
          >
            <span className="text-gold-gradient">{SITE_CONFIG.brandName}</span>
          </h1>

          {/* Gold hairline divider */}
          <div aria-hidden="true" className="mt-6 h-px w-20 bg-[#D4AF37]" />

          {/* Headline */}
          <h2
            className="mt-6 max-w-2xl font-display text-2xl font-medium leading-[1.25] text-[#F5F2EB] sm:text-3xl lg:text-[2.15rem]"
            style={{ textWrap: 'balance' }}
          >
            {SITE_CONFIG.heroHeadline}
          </h2>

          {/* Description */}
          <p className="mt-5 max-w-xl text-base leading-[1.7] tracking-[0.01em] text-[#C5BEB2] sm:text-[1.05rem]">
            {SITE_CONFIG.heroDescription}
          </p>

          {/* Primary CTAs */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#portfolio"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-[#D4AF37] px-8 py-3.5 text-sm font-semibold tracking-[0.08em] text-[#070707] transition-all duration-200 hover:bg-[#E7C967] whitespace-nowrap shrink-0"
            >
              <span>VIEW MY WORK</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-[48px] items-center justify-center border border-[#D4AF37]/70 bg-[#070707]/50 px-8 py-3.5 text-sm font-semibold tracking-[0.08em] text-[#F5F2EB] backdrop-blur-sm transition-all duration-200 hover:border-[#D4AF37] hover:bg-[#D4AF37]/12 hover:text-[#E7C967] whitespace-nowrap shrink-0"
            >
              HIRE ME
            </a>
          </div>
        </div>

        {/* Right-column functional showreel preview trigger */}
        <div className="flex lg:col-span-4 lg:justify-end">
          <button
            type="button"
            onClick={onOpenShowreel}
            className="group flex w-full max-w-xs items-center gap-4 border border-[#28231B] bg-[#0F0E0C]/80 p-4 text-left backdrop-blur-md transition-colors duration-200 hover:border-[#D4AF37]/80"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#D4AF37]/60 bg-[#D4AF37]/10 text-[#D4AF37] transition-colors duration-200 group-hover:bg-[#D4AF37] group-hover:text-[#070707]">
              <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold text-[#F5F2EB] transition-colors duration-200 group-hover:text-[#E7C967]">
                Preview Showreel
              </span>
              <span className="mt-0.5 block truncate text-xs text-[#A8A194]">
                {SITE_CONFIG.showreelUrl ? 'Play featured reel' : 'Open reel viewer & link setup'}
              </span>
            </span>
          </button>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-3 text-xs tracking-[0.08em] text-[#9E9789] sm:flex">
        <span>Scroll to explore</span>
        <span aria-hidden="true" className="h-px w-8 bg-[#D4AF37]/60" />
      </div>
    </section>
  );
}
