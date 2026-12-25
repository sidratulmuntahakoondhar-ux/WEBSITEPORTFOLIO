import { useEffect, useState } from 'react';
import { Check, Copy, Mail, MessageCircle, Send } from 'lucide-react';
import { SERVICES, SITE_CONFIG } from '../data/portfolio';

interface ContactSectionProps {
  selectedService: string;
}

export function ContactSection({ selectedService }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(SERVICES[0].title);
  const [details, setDetails] = useState('');
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
    }
  }, [selectedService]);

  const buildBriefText = () => {
    const lines = [
      `Hello Nazar Muhammad,`,
      ``,
      `I would like to discuss a video editing project.`,
      name ? `Name: ${name}` : '',
      email ? `Email: ${email}` : '',
      `Service: ${service}`,
      details ? `Project Details: ${details}` : '',
    ].filter((line, idx, arr) => line !== '' || arr[idx - 1] !== '');
    return lines.join('\n');
  };

  const whatsappDirectUrl = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    'Hello Nazar Muhammad, I have a video editing project I would like to discuss.'
  )}`;

  const whatsappBriefUrl = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    buildBriefText()
  )}`;

  const emailDirectUrl = `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
    'Video Editing Project Inquiry'
  )}`;

  const emailBriefUrl = `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
    `Project Inquiry: ${service}`
  )}&body=${encodeURIComponent(buildBriefText())}`;

  const copyValue = async (text: string, field: 'phone' | 'email') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 bg-[#070707] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left direct contact column */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium tracking-[0.06em] text-[#D4AF37]">
              Start a Project
            </p>
            <h2
              className="mt-3 font-display font-semibold leading-[1.08] tracking-[-0.01em] text-[#F5F2EB]"
              style={{
                fontSize: 'clamp(2.1rem, 3.8vw, 3.3rem)',
                textWrap: 'balance',
              }}
            >
              Let&apos;s Work Together
            </h2>

            <p className="mt-5 max-w-md text-[1.02rem] leading-[1.7] text-[#C5BEB2]">
              Have a project in mind? Let&apos;s turn your ideas into something extraordinary.
            </p>

            {/* Primary direct WhatsApp + Email buttons */}
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-[#D4AF37] px-6 py-3 text-sm font-semibold tracking-[0.05em] text-[#070707] transition-colors duration-200 hover:bg-[#E7C967] whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Me</span>
              </a>

              <a
                href={emailDirectUrl}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 border border-[#D4AF37]/70 bg-transparent px-6 py-3 text-sm font-semibold tracking-[0.05em] text-[#F5F2EB] transition-colors duration-200 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 hover:text-[#E7C967] whitespace-nowrap shrink-0"
              >
                <Mail className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                <span>Send Email</span>
              </a>
            </div>

            {/* Direct contact info rows */}
            <div className="mt-10 divide-y divide-[#28231B] border-y border-[#28231B]">
              <div className="flex items-center justify-between gap-4 py-5">
                <div className="min-w-0">
                  <p className="text-xs tracking-[0.05em] text-[#9E9789]">
                    Phone / WhatsApp
                  </p>
                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block font-mono text-base tabular-nums text-[#F5F2EB] transition-colors duration-200 hover:text-[#D4AF37]"
                  >
                    {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue(SITE_CONFIG.contact.phoneDisplay, 'phone')}
                  aria-label="Copy phone number"
                  className="inline-flex h-10 items-center gap-1.5 border border-[#28231B] px-3 text-xs font-medium text-[#B8B2A6] transition-colors duration-200 hover:border-[#D4AF37] hover:text-[#D4AF37] shrink-0"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-4 py-5">
                <div className="min-w-0">
                  <p className="text-xs tracking-[0.05em] text-[#9E9789]">Email</p>
                  <a
                    href={emailDirectUrl}
                    className="mt-1 block truncate text-base text-[#F5F2EB] transition-colors duration-200 hover:text-[#D4AF37]"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue(SITE_CONFIG.contact.email, 'email')}
                  aria-label="Copy email address"
                  className="inline-flex h-10 items-center gap-1.5 border border-[#28231B] px-3 text-xs font-medium text-[#B8B2A6] transition-colors duration-200 hover:border-[#D4AF37] hover:text-[#D4AF37] shrink-0"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Project Brief Composer */}
          <div className="border border-[#28231B] bg-[#0F0E0C] p-6 sm:p-8 lg:col-span-7 lg:p-10">
            <h3 className="font-display text-2xl font-semibold text-[#F5F2EB]">
              Send a Project Brief
            </h3>
            <p className="mt-2 text-sm text-[#B8B2A6]">
              Share a quick overview below and launch it straight into WhatsApp or your email app.
            </p>

            <form className="mt-8 space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium tracking-[0.04em] text-[#D4AF37]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="mt-2 w-full border border-[#28231B] bg-[#070707] px-4 py-3 text-sm text-[#F5F2EB] placeholder:text-[#6B6559] transition-colors duration-200 focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium tracking-[0.04em] text-[#D4AF37]"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="mt-2 w-full border border-[#28231B] bg-[#070707] px-4 py-3 text-sm text-[#F5F2EB] placeholder:text-[#6B6559] transition-colors duration-200 focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-service"
                  className="block text-xs font-medium tracking-[0.04em] text-[#D4AF37]"
                >
                  Service Needed
                </label>
                <select
                  id="contact-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="mt-2 w-full border border-[#28231B] bg-[#070707] px-4 py-3 text-sm text-[#F5F2EB] transition-colors duration-200 focus:border-[#D4AF37] focus:outline-none"
                >
                  {SERVICES.map((svc) => (
                    <option key={svc.index} value={svc.title}>
                      {svc.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-details"
                  className="block text-xs font-medium tracking-[0.04em] text-[#D4AF37]"
                >
                  Project Details & Timeline
                </label>
                <textarea
                  id="contact-details"
                  rows={4}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Tell me about your footage, target platform, style reference, or deadline..."
                  className="mt-2 w-full border border-[#28231B] bg-[#070707] px-4 py-3 text-sm leading-[1.65] text-[#F5F2EB] placeholder:text-[#6B6559] transition-colors duration-200 focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={whatsappBriefUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 bg-[#D4AF37] px-6 py-3 text-xs font-semibold tracking-[0.06em] text-[#070707] transition-colors duration-200 hover:bg-[#E7C967] sm:flex-none whitespace-nowrap shrink-0"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Send via WhatsApp</span>
                </a>

                <a
                  href={emailBriefUrl}
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 border border-[#28231B] bg-[#070707] px-6 py-3 text-xs font-semibold tracking-[0.06em] text-[#F5F2EB] transition-colors duration-200 hover:border-[#D4AF37] hover:text-[#D4AF37] sm:flex-none whitespace-nowrap shrink-0"
                >
                  <Mail className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                  <span>Send via Email</span>
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
