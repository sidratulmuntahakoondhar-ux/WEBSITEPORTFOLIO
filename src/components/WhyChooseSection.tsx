import { STRENGTHS } from '../data/portfolio';

export function WhyChooseSection() {
  return (
    <section
      id="why-me"
      className="scroll-mt-20 border-b border-[#28231B] bg-[#0B0A08] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left heading column */}
          <div className="lg:col-span-4">
            <p className="text-sm font-medium tracking-[0.06em] text-[#D4AF37]">
              Working Standards
            </p>
            <h2
              className="mt-3 font-display font-semibold leading-[1.1] tracking-[-0.01em] text-[#F5F2EB]"
              style={{
                fontSize: 'clamp(2rem, 3.6vw, 3.1rem)',
                textWrap: 'balance',
              }}
            >
              Why Choose Me?
            </h2>
            <p className="mt-5 text-[0.98rem] leading-[1.7] text-[#B8B2A6]">
              Clear creative direction, reliable timelines, and high-caliber finishing built
              for clients who expect their visual identity to look world-class.
            </p>
          </div>

          {/* Right 2-column strength list */}
          <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-8">
            {STRENGTHS.map((item) => (
              <div
                key={item.index}
                className="border-t border-[#28231B] pt-6 transition-colors duration-200 hover:border-[#D4AF37]/70"
              >
                <span className="font-mono text-xs tabular-nums tracking-[0.08em] text-[#D4AF37]">
                  {item.index}
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold text-[#F5F2EB]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.68] text-[#B8B2A6]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
