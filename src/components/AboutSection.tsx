import { useState } from 'react';
import { ArrowRight, Film } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolio';

const CRAFT_PILLARS = [
  {
    label: 'Editorial Focus',
    value: 'Pacing, story structure, and high-retention visual rhythm.',
  },
  {
    label: 'Finishing Craft',
    value: 'Cohesive color grading, clean audio mixing, and refined transitions.',
  },
  {
    label: 'Delivery Scope',
    value: 'Vertical Reels, 16:9 YouTube films, hospitality promos, and ad spots.',
  },
];

export function AboutSection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-[#28231B] bg-[#070707] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left editorial visual column */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[380px] overflow-hidden border border-[#28231B] bg-[#0F0E0C]">
              {!imgFailed ? (
                <img
                  src={SITE_CONFIG.aboutImage}
                  alt="Cinema camera lens, editing dial, and filmmaker workspace bathed in warm light"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-out hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full min-h-[380px] w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.14)_0%,#0F0E0C_70%)] p-8 text-center">
                  <Film className="h-10 w-10 text-[#D4AF37]" aria-hidden="true" />
                  <p className="mt-4 font-display text-xl text-[#F5F2EB]">
                    {SITE_CONFIG.brandName}
                  </p>
                  <p className="mt-1 text-sm text-[#A8A194]">Post-Production Studio</p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070707]/60 via-transparent to-transparent"
              />
            </div>
          </div>

          {/* Right narrative column */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-sm font-medium tracking-[0.06em] text-[#D4AF37]">
                Editor Profile
              </p>
              <h2
                className="mt-3 font-display font-semibold leading-[1.1] tracking-[-0.01em] text-[#F5F2EB]"
                style={{
                  fontSize: 'clamp(2rem, 3.6vw, 3.1rem)',
                  textWrap: 'balance',
                }}
              >
                About Me
              </h2>

              <p className="mt-6 max-w-2xl text-lg leading-[1.75] tracking-[0.01em] text-[#DED8CD]">
                {SITE_CONFIG.aboutBio}
              </p>

              <p className="mt-5 max-w-2xl text-[0.98rem] leading-[1.75] text-[#B8B2A6]">
                Whether shaping a fast-paced vertical reel for a global brand, crafting an
                atmospheric showcase for a luxury resort, or structuring a long-form YouTube
                narrative, the goal stays the same: make every frame feel intentional, clear,
                and unforgettable.
              </p>
            </div>

            {/* Clean unboxed hairline summary */}
            <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[#28231B] pt-8 sm:grid-cols-3">
              {CRAFT_PILLARS.map((pillar) => (
                <div key={pillar.label}>
                  <h3 className="text-sm font-semibold text-[#D4AF37]">{pillar.label}</h3>
                  <p className="mt-2 text-sm leading-[1.6] text-[#B8B2A6]">{pillar.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <a
                href="#services"
                className="group inline-flex items-center gap-2 text-sm font-semibold tracking-[0.05em] text-[#F5F2EB] transition-colors duration-200 hover:text-[#D4AF37]"
              >
                <span>Explore editing services</span>
                <ArrowRight
                  className="h-4 w-4 text-[#D4AF37] transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
