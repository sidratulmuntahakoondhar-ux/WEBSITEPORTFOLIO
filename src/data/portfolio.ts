import heroCinemaSuite from '../assets/images/hero_cinema_suite_1798206141207.jpg';
import aboutEditorStudio from '../assets/images/about_editor_studio_1798206141993.jpg';
import portfolioHotelResort from '../assets/images/portfolio_hotel_resort_1798206143747.jpg';
import portfolioCommercialProduct from '../assets/images/portfolio_commercial_product_1798206143884.jpg';
import portfolioCinematicEdit from '../assets/images/portfolio_cinematic_edit_1798206144199.jpg';
import portfolioReelsVertical from '../assets/images/portfolio_reels_vertical_1798206142315.jpg';

/**
 * ============================================================================
 *  PORTFOLIO CONFIGURATION — NAZAR MUHAMMAD
 * ============================================================================
 *  Update your name, contact links, social handles, and portfolio videos here.
 *  You can also add/edit video links directly inside the website using the
 *  "Manage Videos" button in the Portfolio section (saved to localStorage),
 *  then copy the generated code back into this file for permanent updates.
 * ============================================================================
 */

export const PORTFOLIO_CATEGORIES = [
  'All',
  'Social Media Reels',
  'YouTube Videos',
  'Hotel Promotions',
  'Commercial Advertisements',
  'Cinematic Edits',
] as const;

export type PortfolioCategory = (typeof PORTFOLIO_CATEGORIES)[number];

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  format: '16:9 Widescreen' | '9:16 Vertical' | '2.39:1 Anamorphic';
  duration: string;
  description: string;
  /** Preview still image path or HTTPS image URL */
  thumbnail: string;
  /**
   * Paste your own YouTube, Vimeo, or direct MP4/WebM video URL here.
   * Leave empty to display the cinematic placeholder preview frame.
   */
  videoUrl: string;
  /** Visual variant for bespoke typographic/SVG placeholder card when thumbnail is empty */
  editorialTheme?: 'youtube-timeline' | 'cinema-gold';
  /** Featured Bento span on desktop grid */
  featured?: boolean;
}

export interface ServiceItem {
  index: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface StrengthItem {
  index: string;
  title: string;
  description: string;
}

export const SITE_CONFIG = {
  brandName: 'Nazar Muhammad',
  role: 'Professional Video Editor & Visual Storyteller',
  heroHeadline: 'Turning Your Vision Into Cinematic Reality.',
  heroDescription:
    'I create engaging, high-quality videos that capture attention, tell stories, and help brands stand out.',
  aboutBio:
    "I'm Nazar Muhammad, a passionate professional video editor specializing in creative, cinematic, and engaging video content. I help creators, businesses, hotels, and brands bring their ideas to life through professional video editing.",
  footerTagline: 'Creating Visual Stories That Matter.',
  /**
   * Optional main showreel video URL (YouTube, Vimeo, or MP4).
   * Leave empty to show the studio preview still with option to attach a link.
   */
  showreelUrl: '',
  heroBackgroundImage: heroCinemaSuite,
  aboutImage: aboutEditorStudio,
  contact: {
    phoneDisplay: '03121388422',
    whatsappNumber: '923121388422',
    email: 'nazarkoondhar24117@gmail.com',
  },
  /** Replace these placeholder URLs with your actual profile links */
  socials: {
    instagram: 'https://instagram.com/',
    youtube: 'https://youtube.com/',
    tiktok: 'https://tiktok.com/',
  },
};

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    title: 'Instagram Reels Editing',
    description:
      'High-retention vertical edits built with crisp pacing, seamless transitions, motion text, and tailored sound design.',
    deliverable: '9:16 Vertical · Hooks & Captions',
  },
  {
    index: '02',
    title: 'YouTube Video Editing',
    description:
      'Structured long-form storytelling designed to keep viewers watching from the opening frame to the closing call to action.',
    deliverable: '16:9 Long-Form · Narrative Pacing',
  },
  {
    index: '03',
    title: 'Hotel & Resort Promotional Videos',
    description:
      'Atmospheric hospitality films that showcase architecture, suites, dining, and ambiance to inspire direct bookings.',
    deliverable: 'Color Graded · Brand Showcase',
  },
  {
    index: '04',
    title: 'Business Promotional Videos',
    description:
      'Polished corporate and brand promos that clarify your offer, build credibility, and elevate your market presence.',
    deliverable: 'Commercial Cut · Multi-Format',
  },
  {
    index: '05',
    title: 'Social Media Content',
    description:
      'Consistent, scroll-stopping short-form cuts adapted for Instagram, TikTok, YouTube Shorts, and LinkedIn campaigns.',
    deliverable: 'Cross-Platform · Ready to Post',
  },
  {
    index: '06',
    title: 'Cinematic Video Editing',
    description:
      'Mood-driven sequencing, refined color grading, and layered audio scoring that give your footage a theatrical finish.',
    deliverable: 'Film Grade · Sound Design',
  },
  {
    index: '07',
    title: 'Product Advertisement Videos',
    description:
      'Sharp, high-contrast commercial edits focused on texture, movement, and lighting to position products as desirable.',
    deliverable: 'Ad Ready · Launch Cuts',
  },
  {
    index: '08',
    title: 'Travel & Lifestyle Videos',
    description:
      'Evocative visual diaries that weave destinations, energy, and authentic moments into memorable story-led films.',
    deliverable: 'Rhythm Cuts · Natural Color',
  },
];

export const STRENGTHS: StrengthItem[] = [
  {
    index: '01',
    title: 'Creative storytelling',
    description: 'Every cut serves the narrative—shaping raw footage into emotion, momentum, and a clear visual arc.',
  },
  {
    index: '02',
    title: 'Professional editing',
    description: 'Broadcast-clean timelines, balanced audio mixes, smooth speed ramping, and consistent color grading.',
  },
  {
    index: '03',
    title: 'Attention to detail',
    description: 'Frame-accurate transitions, deliberate typography, and polished sound cues that separate luxury work from templates.',
  },
  {
    index: '04',
    title: 'Engaging visual content',
    description: 'Intentional pacing crafted to earn attention quickly and hold viewer focus across mobile and widescreen displays.',
  },
  {
    index: '05',
    title: 'Reliable communication',
    description: 'Clear milestones, responsive feedback rounds, and structured file delivery from brief to final export.',
  },
  {
    index: '06',
    title: 'International client support',
    description: 'Flexible remote workflow built for creators, hotels, agencies, and brands collaborating across time zones.',
  },
];

/**
 * Default placeholder portfolio items.
 * Swap `videoUrl` with your own YouTube, Vimeo, or MP4 link to activate playback.
 */
export const DEFAULT_PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'hotel-coastal-sanctuary',
    title: 'Cliffside Retreat — Hospitality Showcase',
    category: 'Hotel Promotions',
    format: '16:9 Widescreen',
    duration: '01:45',
    description:
      'Preview placeholder for a luxury hotel and resort film. Replace this entry with your own twilight architecture reel, suite tour, or hospitality promo.',
    thumbnail: portfolioHotelResort,
    videoUrl: '',
    featured: true,
  },
  {
    id: 'reel-midnight-tourer',
    title: 'Midnight Boulevard — Luxury Reel',
    category: 'Social Media Reels',
    format: '9:16 Vertical',
    duration: '00:38',
    description:
      'Preview placeholder for high-impact vertical Reels and TikTok cuts featuring beat-synced pacing, reflective night grading, and dynamic speed ramps.',
    thumbnail: portfolioReelsVertical,
    videoUrl: '',
  },
  {
    id: 'commercial-obsidian-fragrance',
    title: 'Noir Atelier — Product Commercial',
    category: 'Commercial Advertisements',
    format: '16:9 Widescreen',
    duration: '00:52',
    description:
      'Preview placeholder for a macro product advertisement. Ideal for luxury goods, fragrance, watches, technology, and brand launch spots.',
    thumbnail: portfolioCommercialProduct,
    videoUrl: '',
  },
  {
    id: 'cinematic-alpine-passage',
    title: 'Alpine Dusk — Cinematic Feature Edit',
    category: 'Cinematic Edits',
    format: '2.39:1 Anamorphic',
    duration: '02:30',
    description:
      'Preview placeholder for an atmospheric short film, travel edit, or documentary-style narrative finished with anamorphic framing and rich film grading.',
    thumbnail: portfolioCinematicEdit,
    videoUrl: '',
  },
  {
    id: 'youtube-creator-story',
    title: 'Creator Narrative — Long-Form Edit',
    category: 'YouTube Videos',
    format: '16:9 Widescreen',
    duration: '12:18',
    description:
      'Preview placeholder for a retention-focused YouTube video with structured chapters, clean visual pacing, and refined audio finishing.',
    thumbnail: '',
    editorialTheme: 'youtube-timeline',
    videoUrl: '',
  },
];
