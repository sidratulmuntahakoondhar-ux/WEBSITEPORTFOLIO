import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolio';

const SOCIAL_LINKS = [
  { label: 'Instagram', href: SITE_CONFIG.socials.instagram },
  { label: 'YouTube', href: SITE_CONFIG.socials.youtube },
  { label: 'TikTok', href: SITE_CONFIG.socials.tiktok },
];

export function Footer() {
  return (
    <footer className="border-t border-[#28231B] bg-[#050505] py-14">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <a
              href="#top"
              className="font-display text-2xl font-semibold tracking-[0.06em] text-[#F5F2EB] transition-colors duration-200 hover:text-[#D4AF37]"
            >
              {SITE_CONFIG.brandName.toUpperCase()}
            </a>
            <p className="mt-2.5 text-sm italic font-display text-[#C5BEB2]">
              &ldquo;{SITE_CONFIG.footerTagline}&rdquo;
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[40px] items-center gap-1 text-sm font-medium text-[#B8B2A6] transition-colors duration-200 hover:text-[#D4AF37]"
              >
                <span>{social.label}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-[#D4AF37] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-[#28231B]/80 pt-6 text-xs text-[#9E9789] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.brandName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#about" className="transition-colors hover:text-[#F5F2EB]">
              About
            </a>
            <a href="#services" className="transition-colors hover:text-[#F5F2EB]">
              Services
            </a>
            <a href="#portfolio" className="transition-colors hover:text-[#F5F2EB]">
              Portfolio
            </a>
            <a href="#contact" className="transition-colors hover:text-[#F5F2EB]">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
