import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/portfolio';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="scroll-mt-20 border-b border-[#28231B] bg-[#0B0A08] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#28231B] pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium tracking-[0.06em] text-[#D4AF37]">
              Editing Capabilities
            </p>
            <h2
              className="mt-3 font-display font-semibold leading-[1.1] tracking-[-0.01em] text-[#F5F2EB]"
              style={{
                fontSize: 'clamp(2rem, 3.6vw, 3.1rem)',
                textWrap: 'balance',
              }}
            >
              My Services
            </h2>
          </div>
          <p className="max-w-md text-[0.98rem] leading-[1.65] text-[#B8B2A6]">
            Tailored post-production services built for creators, hotels, businesses, and
            international brands seeking a distinct cinematic signature.
          </p>
        </div>

        {/* 8 Services in architectural hairline grid */}
        <div className="grid grid-cols-1 divide-y divide-[#28231B] border-b border-[#28231B] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
          {SERVICES.map((service, idx) => {
            const borderClasses = [
              'sm:border-b border-[#28231B]',
              idx % 2 === 0 ? 'sm:border-r' : 'sm:border-r-0',
              idx % 4 !== 3 ? 'lg:border-r' : 'lg:border-r-0',
              idx >= 4 ? 'lg:border-b-0' : 'lg:border-b',
              idx >= 6 ? 'sm:border-b-0' : '',
            ]
              .filter(Boolean)
              .join(' ');

            return (
              <article
                key={service.index}
                className={`group flex h-full flex-col justify-between bg-[#0B0A08] p-7 transition-colors duration-200 hover:bg-[#13110D] lg:p-8 ${borderClasses}`}
              >
                <div>
                  <span className="font-mono text-xs tabular-nums tracking-[0.08em] text-[#D4AF37]">
                    {service.index}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-semibold leading-[1.28] text-[#F5F2EB] transition-colors duration-200 group-hover:text-[#E7C967]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.68] text-[#B8B2A6]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-8 flex flex-col gap-4 border-t border-[#28231B]/80 pt-5">
                  <span className="text-xs tracking-[0.03em] text-[#9E9789]">
                    {service.deliverable}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex w-fit items-center gap-1.5 text-xs font-semibold tracking-[0.06em] text-[#D4AF37] transition-colors duration-200 hover:text-[#E7C967]"
                  >
                    <span>Book this service</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
