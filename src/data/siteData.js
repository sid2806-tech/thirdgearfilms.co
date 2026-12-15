export const BRAND = {
  name: 'Third Gear Films',
  domain: 'thirdgearfilms.co',
  heroTitle: 'the flow of cinema',
  heroSubtitle:
    'thirdgearfilms.co captures commercial ads, reels, photoshoots, weddings, and pre-wedding stories in high gear.',
  phoneDisplay: '+91 96990 69137',
  phoneRaw: '9699069137',
  telHref: 'tel:+919699069137',
  whatsappHref:
    'https://wa.me/919699069137?text=Hi%20Third%20Gear%20Films%2C%20I%20would%20like%20to%20book%20a%20production%20shoot.',
  email: 'hello@thirdgearfilms.co',
  location: 'Mumbai • Pune • Pan-India & Destination',
};

export const SERVICES = [
  {
    id: 'production-shoot',
    slug: 'Production Shoot',
    title: 'Production Shoot',
    tagline: 'Concept, cinema crew, lighting & DI color.',
    description:
      'Complete turnkey film and digital production built for brands, agencies, and creators. From location scouting and art direction to 4K/6K cinema camera rigs and post-production.',
    deliverables: [
      'Creative Direction & Storyboarding',
      'ARRI / RED / Sony Cinema Camera Crew',
      'Studio & On-Location Grip + Gaffer',
      'Sound Design & DI Color Grading',
    ],
    turnaround: '7–14 Days',
    image: '/images/hero-cinema.jpg',
    accent: 'purple',
  },
  {
    id: 'advertisement',
    slug: 'Advertisement',
    title: 'Advertisement',
    tagline: 'Commercial films & brand launch spots.',
    description:
      'Sharp visual storytelling engineered to move markets and elevate brand recall. Crafted for automotive, fashion, D2C, luxury hospitality, and product launches.',
    deliverables: [
      '30s / 60s Hero Brand Film',
      '15s Performance Cutdowns',
      'High-Speed Product Tabletop',
      'Broadcast & Digital Masters',
    ],
    turnaround: '10–14 Days',
    image: '/images/work-ad.jpg',
    accent: 'amber',
  },
  {
    id: 'reels',
    slug: 'Reels',
    title: 'Reels',
    tagline: 'Scroll-stopping vertical 9:16 social cuts.',
    description:
      'Kinetic pacing, rhythmic edits, and bold visual hooks tailored for Instagram Reels, YouTube Shorts, and creator campaigns that stay culturally current.',
    deliverables: [
      'Vertical 9:16 4K Delivery',
      'Dynamic Speed-Ramp & VFX Cuts',
      'Beat-Synced Audio Mastering',
      'Monthly Content Batches',
    ],
    turnaround: '48–72 Hours',
    image: '/images/work-reels.jpg',
    accent: 'purple',
  },
  {
    id: 'photoshoot',
    slug: 'Photoshoot',
    title: 'Photoshoot',
    tagline: 'Editorial, fashion & luxury product stills.',
    description:
      'Sculpted lighting, magazine-grade framing, and natural skin-true retouching for fashion lookbooks, founder portraits, and campaign key visuals.',
    deliverables: [
      'Studio or Outdoor Editorial Set',
      'Tethered Live Client Review',
      'High-Res Print & Web Plates',
      'Editorial Color Retouching',
    ],
    turnaround: '5–7 Days',
    image: '/images/work-photoshoot.jpg',
    accent: 'amber',
  },
  {
    id: 'wedding',
    slug: 'Wedding Shoots',
    title: 'Wedding Shoots',
    tagline: 'Timeless cinema films & candid photography.',
    description:
      'Discreet, documentary-meets-cinema storytelling that preserves every ritual, glance, and celebration in rich 35mm-inspired warmth.',
    deliverables: [
      'Cinema Highlight Film (5–8 min)',
      'Full Documentary Feature Edit',
      'Candid & Editorial Stills',
      'Next-Day Teaser Reel',
    ],
    turnaround: '3–5 Weeks',
    image: '/images/work-wedding.jpg',
    accent: 'purple',
  },
  {
    id: 'prewedding',
    slug: 'Pre-Wedding',
    title: 'Pre-Wedding',
    tagline: 'Art-directed couple films & portraits.',
    description:
      'Tailored narrative concepts shot at golden hour, architectural landmarks, or coastal destinations—crafted to feel like a theatrical film trailer.',
    deliverables: [
      'Custom Concept & Styling Guide',
      '2–3 Minute Cinema Concept Film',
      '60+ Fine-Art Retouched Stills',
      'Vertical Save-the-Date Reel',
    ],
    turnaround: '10–14 Days',
    image: '/images/work-prewedding.jpg',
    accent: 'amber',
  },
];

export const STORIES_IN_MOTION = [
  {
    id: 'apex-gt-commercial',
    title: 'Apex Velocity',
    subtitle: 'Commercial Advertisement • 60s Director Cut',
    category: 'Advertisement',
    client: 'Apex Motors India',
    year: '2026',
    duration: '01:02',
    gear: 'ARRI Alexa Mini LF • Anamorphic Primes',
    image: '/images/work-ad.jpg',
    summary:
      'A nocturnal studio-and-tarmac commercial shoot combining high-speed tracking rigs, custom overhead softboxes, and visceral sound design.',
    deliverables: ['60s Hero Film', '3x 15s Ad Cuts', 'Print Key Visuals'],
  },
  {
    id: 'kinetic-pulse-reels',
    title: 'Kinetic Pulse',
    subtitle: 'Reels Production • 12-Part Social Drop',
    category: 'Reels',
    client: 'Pulse Streetwear & Audio',
    year: '2026',
    duration: '12 × 25s',
    gear: 'Sony FX6 • FPV & Gimbal Motion Rig',
    image: '/images/work-reels.jpg',
    summary:
      'High-tempo vertical reels engineered with Astera tube lighting, whip-pan transitions, and beat-locked color shifts for maximum organic reach.',
    deliverables: ['12 Vertical 9:16 Reels', 'Behind-the-Scenes Cut', 'Audio Stems'],
  },
  {
    id: 'noir-atelier-editorial',
    title: 'Noir Atelier AW26',
    subtitle: 'Editorial Photoshoot • Lookbook Campaign',
    category: 'Photoshoot',
    client: 'Noir Atelier Studio',
    year: '2026',
    duration: '48 Frames',
    gear: 'Medium Format • Broncolor Sculpted Strobes',
    image: '/images/work-photoshoot.jpg',
    summary:
      'Warm burnt-amber backdrop portraits highlighting sharp tailoring, natural motion, and tactile fabric grain for an autumn-winter luxury campaign.',
    deliverables: ['Campaign Lookbook', 'Billboard Crops', 'E-Com Stills'],
  },
  {
    id: 'aarav-meera-wedding',
    title: 'Aarav & Meera',
    subtitle: 'Wedding Shoot • Heritage Palace Film',
    category: 'Wedding Shoots',
    client: 'Udaipur Destination Wedding',
    year: '2026',
    duration: '07:40',
    gear: 'Dual RED V-Raptor • Vintage Cine Lenses',
    image: '/images/work-wedding.jpg',
    summary:
      'Three days of intimate heritage celebrations captured in natural golden backlight, live vows audio, and timeless editorial portraits.',
    deliverables: ['7-Min Cinema Film', '900+ Curated Stills', 'Next-Day Reel'],
  },
  {
    id: 'dusk-horizon-prewedding',
    title: 'Afterglow Ridge',
    subtitle: 'Pre-Wedding • Coastal & Architectural Story',
    category: 'Pre-Wedding',
    client: 'Rohan & Kiara',
    year: '2026',
    duration: '03:15',
    gear: 'Sony FX3 • Steadicam & Drone 4K',
    image: '/images/work-prewedding.jpg',
    summary:
      'A twilight architectural and cliffside pre-wedding film pairing soft amber silhouettes with sweeping aerial frames.',
    deliverables: ['3-Min Concept Film', '75 Retouched Portraits', 'Save-the-Date'],
  },
  {
    id: 'third-gear-bts',
    title: 'Behind Third Gear',
    subtitle: 'Production Shoot • Studio Craft Reel',
    category: 'Production Shoot',
    client: 'thirdgearfilms.co Original',
    year: '2026',
    duration: '01:45',
    gear: 'Full Grip, Gaffer & Ronin RS4 Pro Rig',
    image: '/images/hero-cinema.jpg',
    summary:
      'Inside our production floor: pre-light tests, motorized slider choreography, and live color-pipeline monitoring on set.',
    deliverables: ['Studio Showreel', 'Crew & Gear Kit', 'DI Pipeline'],
  },
];

export const PILLAR_LOGOS = [
  { label: 'PRODUCTION', service: 'Production Shoot' },
  { label: 'AD FILMS', service: 'Advertisement' },
  { label: 'REELS', service: 'Reels' },
  { label: 'PHOTOSHOOT', service: 'Photoshoot' },
  { label: 'WEDDINGS', service: 'Wedding Shoots' },
];

export const CULTURE_CARDS = [
  { id: 'c1', image: '/images/hero-cinema.jpg', alt: 'Cinema camera production rig on set' },
  { id: 'c2', image: '/images/work-ad.jpg', alt: 'Commercial advertisement studio lighting' },
  { id: 'c3', image: '/images/work-photoshoot.jpg', alt: 'Editorial fashion photoshoot portrait' },
  { id: 'c4', image: '/images/work-reels.jpg', alt: 'Dynamic vertical reels production' },
  { id: 'c5', image: '/images/work-wedding.jpg', alt: 'Luxury wedding cinema golden hour' },
];

export const DIGITAL_FLOW_CARDS = [
  {
    id: 'df1',
    label: 'Advertisement',
    image: '/images/work-ad.jpg',
    alt: 'Commercial Advertisement Production',
  },
  {
    id: 'df2',
    label: 'Instagram Reels',
    image: '/images/work-reels.jpg',
    alt: 'Vertical Social Reels Production',
  },
  {
    id: 'df3',
    label: 'Photoshoot',
    image: '/images/work-photoshoot.jpg',
    alt: 'Editorial Brand Photoshoot',
  },
  {
    id: 'df4',
    label: 'Wedding & Pre-Wedding',
    image: '/images/work-prewedding.jpg',
    alt: 'Pre-Wedding and Wedding Cinema',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'What types of shoots does thirdgearfilms.co handle?',
    a: 'We execute end-to-end production shoots across commercial advertisements, high-retention social media reels, editorial & brand photoshoots, luxury wedding shoots, and bespoke pre-wedding visual stories.',
  },
  {
    q: 'How fast can I book dates or get a quote?',
    a: 'Call or WhatsApp directly at +91 96990 69137, or submit the booking brief on our Contact page. Most commercial and wedding proposals are delivered within 24 hours.',
  },
  {
    q: 'Do you handle creative direction, styling, and locations?',
    a: 'Yes. Every production includes moodboarding, location scouting, lighting design, crew management, and full post-production (editing, sound design, and DI color grading).',
  },
  {
    q: 'Do you travel for destination weddings and brand campaigns?',
    a: 'Yes — our crew shoots across Mumbai, Pune, Goa, Udaipur, Delhi NCR, and international destinations.',
  },
];
