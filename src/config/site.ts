export type BusinessNiche =
  | 'Dentist'
  | 'MedicalClinic'
  | 'LocalBusiness'
  | 'PhotographyBusiness'
  | 'BeautySalon';

export type TreatmentCategory = 'All' | 'Cosmetic' | 'Implants' | 'General';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  category: Exclude<TreatmentCategory, 'All'>;
  shortDescription: string;
  fullDescription: string;
  priceRange: string;
  duration: string;
  badge?: string;
  image?: string;
  featuredTier?: 'primary' | 'dark' | 'standard';
  iconName: 'Sparkles' | 'ShieldCheck' | 'Smile' | 'HeartHandshake' | 'Sun' | 'Baby';
  procedureSteps: string[];
  faqs: FaqItem[];
}

export interface LocalityItem {
  slug: string;
  name: string;
  city: string;
  postalCode: string;
  landmarks: string[];
  description: string;
  highlights: string[];
  faqs: FaqItem[];
}

export interface OpeningHoursItem {
  dayOfWeek: string[];
  opens: string;
  closes: string;
  label: string;
}

export interface ReelItem {
  id: string;
  handle: string;
  views: string;
  caption: string;
  thumbnail: string;
  treatment: string;
  summary: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  handle: string;
  locality: string;
  initials: string;
  treatment: string;
  rating: number;
  date: string;
  highlight: string;
  text: string;
}

export interface DoctorProfile {
  slug: string;
  name: string;
  initials: string;
  role: string;
  degrees: string;
  registrationNumber: string;
  experience: string;
  locationBadge: string;
  originTitle: string;
  quote: string;
  bio: string;
  credentials: string[];
}

export interface SiteConfig {
  shortName: string;
  instagramHandle: string;
  subtitle: string;
  name: string;
  niche: BusinessNiche;
  nicheLabel: string;
  tagline: string;
  description: string;
  url: string;
  logo: string;
  ogImage: string;
  priceRange: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  bookingUrl?: string;
  address: {
    street: string;
    locality: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    landmark: string;
  };
  geo: {
    latitude: number;
    longitude: number;
  };
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  openingHours: OpeningHoursItem[];
  marqueeItems: string[];
  hero: {
    pill: string;
    headline: string;
    subheadline: string;
    microProof: string;
    image: string;
    reelLikesBadge: string;
    collageTop: string;
    collageBottom: string;
  };
  communityCounters: { value: string; label: string }[];
  mediaMentions: string[];
  reels: ReelItem[];
  doctor: DoctorProfile;
  reviews: ReviewItem[];
  services: ServiceItem[];
  localities: LocalityItem[];
  faqs: FaqItem[];
  socials: {
    instagram?: string;
    facebook?: string;
    justdial?: string;
    practo?: string;
    googleReviewsUrl?: string;
    ratingValue: number;
    reviewCount: number;
  };
}

export const siteConfig: SiteConfig = {
  shortName: 'Arvane',
  instagramHandle: '@arvanedental',
  subtitle: 'JAIPUR SMILE HUB',
  name: 'Arvane Dental Clinic',
  niche: 'Dentist',
  nicheLabel: 'Dental & Smile Studio',
  tagline: 'Jaipur’s most talked-about smile makeover & implant studio.',
  description:
    'Join 15,000+ Jaipur locals who trust Arvane Dental Clinic & Dr. Aian Khan in Raja Park for viral smile makeovers, clear aligners, and painless dental care.',
  url: 'https://arvanedental.vercel.app',
  logo: '/images/hero-studio.jpg',
  ogImage: '/images/hero-studio.jpg',
  priceRange: '₹₹',
  phone: '63772732XX',
  whatsappNumber: '9163772732XX',
  email: 'care@arvanedental.in',
  bookingUrl: 'https://cal.com/example/consultation',
  address: {
    street: '362/1, Lane No. 1, Behind Ramada Hotel',
    locality: 'Raja Park',
    city: 'Jaipur',
    state: 'Rajasthan',
    postalCode: '302004',
    country: 'IN',
    landmark: 'Behind Ramada Hotel, Raja Park (Near Bees Dukaan)',
  },
  geo: {
    latitude: 26.8986,
    longitude: 75.8266,
  },
  googleMapsUrl: 'https://maps.google.com/?q=26.8986,75.8266',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Raja+Park+Jaipur+Rajasthan+302004&output=embed',
  openingHours: [
    {
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '09:30',
      closes: '20:00',
      label: '9:30 AM – 1:30 PM & 5:30 PM – 8:00 PM',
    },
    {
      dayOfWeek: ['Sunday'],
      opens: '11:00',
      closes: '13:30',
      label: '11:00 AM – 1:30 PM (Weekend Slots)',
    },
  ],
  marqueeItems: [
    '15,000+ HAPPY SMILES IN JAIPUR',
    '4.9 ★ ON GOOGLE (1,250+ REVIEWS)',
    'VOTED #1 SMILE STUDIO IN RAJA PARK',
    'WEEKEND SLOTS FILLING FAST',
  ],
  hero: {
    pill: 'Voted #1 Local Favorite in Raja Park',
    headline: 'Where Jaipur shows up for camera-ready smiles.',
    subheadline:
      'Join 15,000+ locals who’ve made us their go-to smile studio. Unmatched vibe, painless treatments, and weekend slots that book out fast.',
    microProof: '420+ patients visited & booked this week',
    image: '/images/hero-studio.jpg',
    reelLikesBadge: '@arvanedental • 12.4K likes',
    collageTop: '/images/after-veneers.jpg',
    collageBottom: '/images/after-whitening.jpg',
  },
  communityCounters: [
    { value: '15,000+', label: 'Happy Local Patients' },
    { value: '1,250+', label: '5-Star Google Reviews' },
    { value: '45K+', label: 'Instagram Community' },
    { value: '#1', label: 'Ranked in Raja Park, Jaipur' },
  ],
  mediaMentions: [
    'JAIPUR CITY AWARDS',
    'PRACTO TOP RATED',
    'GOOGLE 4.9★ LEADER',
    'LBB JAIPUR PICK',
    'TIMES HEALTH ICON',
  ],
  reels: [
    {
      id: 'reel-1',
      handle: '@jaipursmiles',
      views: '34K views',
      caption: '45-min laser whitening before my sister’s wedding ✨',
      thumbnail: '/images/after-whitening.jpg',
      treatment: 'Laser Whitening',
      summary: '5-shade brightening in one desensitised Biolase diode laser session.',
    },
    {
      id: 'reel-2',
      handle: '@meera.k',
      views: '28K views',
      caption: 'Closed my front gap in 7 months with invisible trays!',
      thumbnail: '/images/after-aligners.jpg',
      treatment: 'Clear Aligners',
      summary: '3Shape 3D digital scan + custom removable clear aligner trays.',
    },
    {
      id: 'reel-3',
      handle: '@ankur.jpr',
      views: '19K views',
      caption: 'Zero-pain keyhole dental implant at Raja Park',
      thumbnail: '/images/after-implant.jpg',
      treatment: 'Zirconia Implant',
      summary: 'Guided keyhole implant with custom-shaded monolithic zirconia crown.',
    },
    {
      id: 'reel-4',
      handle: '@priya_mua',
      views: '41K views',
      caption: 'E-Max porcelain veneers that actually look 100% real!',
      thumbnail: '/images/after-veneers.jpg',
      treatment: 'Porcelain Veneers',
      summary: 'Conservative 0.3mm porcelain veneers matched to natural enamel.',
    },
  ],
  doctor: {
    slug: 'dr-aian-khan',
    name: 'Dr. Aian Khan',
    initials: 'AK',
    role: 'Founder & Celebrity Smile Architect',
    degrees: 'BDS, MDS — Periodontology & Oral Implantology',
    registrationNumber: 'Reg. No. RJ-4821-MDS',
    experience: '10+ Years',
    locationBadge: 'Raja Park, Jaipur',
    originTitle: 'How we went from a 1-chair studio to Jaipur’s favorite smile hub',
    quote:
      'People don’t dread visiting us anymore—they bring their friends, shoot their smile reveal reels, and leave with genuine confidence.',
    bio: 'Dr. Aian Khan built Arvane Dental Clinic to turn sterile, intimidating dental visits into Jaipur’s most trusted, high-energy smile transformation hub.',
    credentials: [
      'BDS, MDS — Periodontology & Oral Implantology',
      'Trusted by Jaipur brides, creators & families',
      '15,000+ documented smiles & 1,250+ 5-star reviews',
    ],
  },
  reviews: [
    {
      id: 'rev-1',
      name: 'Priya Mathur',
      handle: '@priya_mathur',
      locality: 'Malviya Nagar, Jaipur',
      initials: 'PM',
      treatment: 'Laser Whitening',
      rating: 5,
      date: '3 days ago',
      highlight: 'Best smile studio vibe in the entire city!',
      text: 'Booked my pre-wedding laser whitening after seeing their reels. Zero sensitivity, super cool studio, and instant 5-shade glow!',
    },
    {
      id: 'rev-2',
      name: 'Meera Khandelwal',
      handle: '@meera.k',
      locality: 'Adarsh Nagar, Jaipur',
      initials: 'MK',
      treatment: 'Clear Aligners',
      rating: 5,
      date: '2 weeks ago',
      highlight: 'Everyone asks where I got my teeth aligned.',
      text: 'Dr. Aian Khan and the team made my 7-month clear aligner journey effortless. No metal wires and super responsive on Instagram & WhatsApp.',
    },
    {
      id: 'rev-3',
      name: 'Raghavendra Singh',
      handle: '@raghav_jpr',
      locality: 'Raja Park, Jaipur',
      initials: 'RS',
      treatment: 'Single-Sitting RCT',
      rating: 5,
      date: '1 week ago',
      highlight: 'Worth every bit of the hype — zero pain!',
      text: 'Came in expecting a scary root canal, left smiling in 45 minutes. Now I understand why 15,000+ Jaipur locals recommend Arvane.',
    },
  ],
  services: [
    {
      id: 'laser-whitening',
      slug: 'laser-teeth-whitening-jaipur',
      title: '45-Min Laser Glow',
      category: 'Cosmetic',
      shortDescription:
        'Jaipur’s #1 pre-wedding & creator favorite — 5 shades brighter in 45 mins with zero sensitivity.',
      fullDescription:
        'Desensitising-infused Diode laser whitening ideal before weddings, shoots, or weekend events.',
      priceRange: '₹7,500',
      duration: '45 Mins',
      badge: 'Most Booked',
      image: '/images/after-whitening.jpg',
      featuredTier: 'primary',
      iconName: 'Sun',
      procedureSteps: [
        'Shade check & air-flow stain polish',
        'Gum barrier & soothing mineral gel',
        '3 cycles of Biolase cold-light laser',
      ],
      faqs: [
        {
          question: 'How fast do results show?',
          answer: 'Immediately in 45 minutes—walk out 4 to 6 shades brighter.',
        },
      ],
    },
    {
      id: 'smile-makeover',
      slug: 'smile-makeover-veneers-jaipur',
      title: 'Porcelain Veneers',
      category: 'Cosmetic',
      shortDescription:
        'Camera-ready E-Max porcelain veneers designed for natural translucency, never fake white.',
      fullDescription:
        'Preview your new smile digitally before we touch a single tooth. Minimally invasive E-max porcelain.',
      priceRange: '₹12,000 / tooth',
      duration: '2 Visits',
      badge: 'Client Favorite',
      image: '/images/after-veneers.jpg',
      featuredTier: 'dark',
      iconName: 'Sparkles',
      procedureSteps: [
        '3Shape 3D Digital Smile Design',
        'Conservative 0.3mm enamel prep',
        'Custom porcelain bonding',
      ],
      faqs: [
        {
          question: 'Can I preview my smile before starting?',
          answer: 'Yes, we show a 3D digital preview and trial smile first.',
        },
      ],
    },
    {
      id: 'clear-aligners',
      slug: 'clear-aligners-braces-jaipur',
      title: 'Invisible Aligners',
      category: 'Cosmetic',
      shortDescription:
        'No metal brackets in photos — straighten gaps and crowding with 3D-scanned clear trays.',
      fullDescription:
        'Custom 3D-printed clear aligners designed for college students, creators, and professionals.',
      priceRange: 'From ₹45,000',
      duration: '6–12 Months',
      badge: 'Trending',
      image: '/images/after-aligners.jpg',
      featuredTier: 'standard',
      iconName: 'Smile',
      procedureSteps: [
        '60-second 3Shape intraoral scan',
        'Custom sequential aligner trays',
        'Retainers & post-align polish',
      ],
      faqs: [
        {
          question: 'Are aligners visible in selfies or reels?',
          answer: 'No, they are crystal clear and virtually invisible on camera.',
        },
      ],
    },
    {
      id: 'dental-implants',
      slug: 'dental-implants-jaipur',
      title: 'Keyhole Zirconia Implants',
      category: 'Implants',
      shortDescription:
        'Permanent, natural-feeling teeth with 3D CBCT keyhole precision and zero stitches.',
      fullDescription:
        'Guided keyhole implant placement with 3D CBCT planning for rapid healing.',
      priceRange: 'From ₹22,000',
      duration: '1-Day Loading',
      badge: 'Top Rated',
      image: '/images/after-implant.jpg',
      featuredTier: 'primary',
      iconName: 'ShieldCheck',
      procedureSteps: [
        '3D CBCT digital jaw scan',
        'Keyhole implant placement',
        'Monolithic zirconia crown',
      ],
      faqs: [
        {
          question: 'How long does recovery take?',
          answer: 'Most patients return to normal routine the very next day.',
        },
      ],
    },
    {
      id: 'painless-root-canal',
      slug: 'painless-root-canal-jaipur',
      title: 'Single-Sitting RCT',
      category: 'General',
      shortDescription:
        '45-minute painless tooth rescue so toothache never ruins your weekend plans.',
      fullDescription:
        'Apex-locator guided single-sitting root canal therapy with topical numbing gel.',
      priceRange: 'From ₹4,500',
      duration: '45 Mins',
      badge: 'Zero Pain',
      image: '/images/after-rct.jpg',
      featuredTier: 'standard',
      iconName: 'HeartHandshake',
      procedureSteps: [
        'Digital X-ray & numbing gel',
        '45-minute rotary cleaning',
        'Protective zirconia crown',
      ],
      faqs: [
        {
          question: 'Is it really completed in 1 visit?',
          answer: 'Yes, 90% of cases finish in a single 45-minute sitting.',
        },
      ],
    },
    {
      id: 'kids-preventive',
      slug: 'kids-preventive-dentistry-jaipur',
      title: 'Full-Arch Smile Rehab',
      category: 'Implants',
      shortDescription:
        'Complete All-on-4 fixed implant bridge restoring full confidence in 72 hours.',
      fullDescription:
        'Fixed implant-supported prosthesis restoring natural chewing and smile aesthetics.',
      priceRange: 'Custom Plan',
      duration: '72 Hours',
      badge: 'Life-Changing',
      image: '/images/after-full-arch.jpg',
      featuredTier: 'standard',
      iconName: 'Baby',
      procedureSteps: [
        '3D CBCT full-arch mapping',
        'Guided titanium implant placement',
        'Fixed full-arch bridge delivery',
      ],
      faqs: [
        {
          question: 'Do I get fixed teeth without removable dentures?',
          answer: 'Yes, All-on-4 provides fixed teeth that never slip.',
        },
      ],
    },
  ],
  localities: [
    {
      slug: 'raja-park',
      name: 'Raja Park',
      city: 'Jaipur',
      postalCode: '302004',
      landmarks: ['Behind Ramada Hotel', '2 mins from Bees Dukaan', 'M.D. Road'],
      description:
        'Jaipur’s #1 rated smile studio at 362/1, Lane No. 1 behind Ramada Hotel in Raja Park.',
      highlights: [
        '15,000+ happy local patients',
        'Weekend & evening slots available',
        'Led by Dr. Aian Khan (BDS, MDS)',
      ],
      faqs: [
        {
          question: 'Where is Arvane Dental Clinic located in Raja Park?',
          answer: '362/1, Lane No. 1, Behind Ramada Hotel, Raja Park, Jaipur 302004.',
        },
      ],
    },
    {
      slug: 'adarsh-nagar',
      name: 'Adarsh Nagar',
      city: 'Jaipur',
      postalCode: '302004',
      landmarks: ['Bees Dukaan', 'Acharya Kriplani Marg', '2 mins from Raja Park'],
      description:
        'Just 2 minutes from Bees Dukaan, Adarsh Nagar—serving Jaipur’s favorite aligners, laser whitening, and implants.',
      highlights: [
        '4.9 ★ Google rated across 1,250+ reviews',
        '3D digital scanning studio',
        'Zero waiting room delays',
      ],
      faqs: [
        {
          question: 'Are weekend slots available near Adarsh Nagar?',
          answer: 'Yes, Saturday evenings and Sunday mornings are open by booking.',
        },
      ],
    },
    {
      slug: 'tilak-nagar',
      name: 'Tilak Nagar',
      city: 'Jaipur',
      postalCode: '302004',
      landmarks: ['JLN Marg', 'Tilak Nagar Park', 'C-Scheme'],
      description:
        'Popular smile makeovers, clear aligners, and painless dental care for Tilak Nagar and C-Scheme.',
      highlights: [
        'Same-day laser whitening & RCT',
        'Direct WhatsApp & Instagram DM booking',
        'Easy parking right outside',
      ],
      faqs: [
        {
          question: 'How do I book from Tilak Nagar?',
          answer: 'Click Reserve Your Spot or message us on WhatsApp for instant slot confirmation.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'Kya weekend par advance booking zaroori hai?',
      answer:
        'Haan! Weekend aur evening slots sabse jaldi fill hote hain, isliye WhatsApp par 30 seconds me apna slot lock karna best rehta hai.',
    },
    {
      question: 'Walk-ins allowed hain ya sirf prior appointment?',
      answer:
        'Emergency cases ke liye walk-ins welcome hain, par zero wait time ke liye prior WhatsApp booking recommended hai.',
    },
    {
      question: 'Wedding / family group smile packages ke liye kaise contact karein?',
      answer:
        'Aap seedha WhatsApp par "Bridal / Family Group" message bhej sakte hain—hum custom multi-member slots aur combo pricing share kar dete hain.',
    },
    {
      question: 'Exact location aur parking ki kya facility hai?',
      answer:
        'Clinic 362/1, Lane No. 1, Behind Ramada Hotel, Raja Park par hai, aur gate ke bahar easy car aur two-wheeler parking available hai.',
    },
  ],
  socials: {
    instagram: 'https://www.instagram.com/arvanedental/',
    googleReviewsUrl: 'https://maps.google.com/?q=26.8986,75.8266',
    ratingValue: 4.9,
    reviewCount: 1250,
  },
};
