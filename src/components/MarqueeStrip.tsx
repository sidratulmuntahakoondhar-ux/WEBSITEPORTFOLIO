const DISCIPLINES = [
  'Instagram Reels Editing',
  'YouTube Storytelling',
  'Hotel & Resort Films',
  'Commercial Advertisements',
  'Color Grading',
  'Travel & Lifestyle Cuts',
  'Sound Design',
];

export function MarqueeStrip() {
  const repeated = [...DISCIPLINES, ...DISCIPLINES];

  return (
    <div
      aria-label="Core video editing disciplines"
      className="relative overflow-hidden border-y border-[#28231B] bg-[#0B0A08] py-4"
    >
      <div className="animate-marquee items-center gap-8">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8 shrink-0">
            <span className="font-display text-sm tracking-[0.06em] text-[#C5BEB2]">
              {item}
            </span>
            <span aria-hidden="true" className="h-1 w-1 rotate-45 bg-[#D4AF37]" />
          </div>
        ))}
      </div>
    </div>
  );
}
