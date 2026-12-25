import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolio';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Why Me', href: '#why-me' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#070707]/95 backdrop-blur-md border-b border-[#28231B]'
          : 'bg-gradient-to-b from-[#070707]/85 to-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 lg:h-[72px] lg:px-10">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-semibold tracking-[0.06em] text-[#F5F2EB] transition-colors duration-200 hover:text-[#D4AF37] whitespace-nowrap shrink-0"
        >
          {SITE_CONFIG.brandName}
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-sm font-medium tracking-[0.02em] text-[#B8B2A6] transition-colors duration-200 hover:text-[#F5F2EB] whitespace-nowrap shrink-0"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-[#D4AF37] transition-transform duration-200 ease-out group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden md:inline-flex items-center justify-center bg-[#D4AF37] px-5 py-2.5 text-xs font-semibold tracking-[0.08em] text-[#070707] transition-colors duration-200 hover:bg-[#E7C967] whitespace-nowrap shrink-0"
          >
            Hire Me
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center border border-[#28231B] text-[#F5F2EB] transition-colors duration-200 hover:border-[#D4AF37] hover:text-[#D4AF37] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#28231B] bg-[#070707] px-6 py-6 md:hidden"
        >
          <div className="flex flex-col divide-y divide-[#28231B]/70">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="flex min-h-[48px] items-center justify-between text-base font-medium text-[#F5F2EB] transition-colors duration-200 hover:text-[#D4AF37]"
              >
                <span>{link.label}</span>
                <span aria-hidden="true" className="text-xs text-[#D4AF37]">
                  →
                </span>
              </a>
            ))}
          </div>
          <a
            href="#contact"
            onClick={handleNavClick}
            className="mt-6 flex min-h-[48px] w-full items-center justify-center bg-[#D4AF37] px-6 py-3 text-sm font-semibold tracking-[0.06em] text-[#070707] transition-colors duration-200 hover:bg-[#E7C967]"
          >
            Hire Me
          </a>
        </nav>
      )}
    </header>
  );
}
