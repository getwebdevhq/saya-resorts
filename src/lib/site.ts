// -----------------------------------------------------------------------
// Single source of truth for SAYA Forest Resort, Alibaug
// -----------------------------------------------------------------------

export const property = {
  name: "Saya Forest Resort",
  subtitle: "Alibaug",
  fullName: "Saya Forest Resort, Alibaug",
  tagline: "Where the forest canopy cradles quiet luxury.",
  taglineLong:
    "A serene forest sanctuary in Alibaug. Every room opens up to living forest vistas, crowned by our signature Forest Chalets.",
  location: "Alibaug, Maharashtra",
  address: "Saya Forest Resort, Chondi-Kihim Road, Alibaug, Maharashtra 402201",
  phone: "+91 98199 78008",
  whatsappNumber: "919819978008",
  email: "Connect@sayaforestresort.com",
  logo: "/images/saya-logo.jpg",
  mapsEmbedSrc:
    "https://www.google.com/maps?q=Alibaug,Maharashtra&output=embed",
  mapsLink: "https://maps.google.com/?q=Alibaug,Maharashtra",
  instagram: "https://instagram.com/sayaforestresort",
};

export function waLink(message: string) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${property.whatsappNumber}?text=${encoded}`;
}

// Short labels so the pill navigation fits on one line at every width.
export const nav = [
  { label: "3D World", href: "#world" },
  { label: "Story", href: "#story" },
  { label: "Chalets", href: "#chalets" },
  { label: "Stays", href: "#rooms" },
  { label: "Experience", href: "#experience" },
  { label: "Gallery", href: "#gallery" },
  { label: "Location", href: "#location" },
  { label: "Contact", href: "#contact" },
];

// Drive time from Mandwa Jetty — keep every mention of it in sync with this.
export const mandwaDriveTime = "35–40 mins";

// Standalone photography used outside the room / gallery data. Everything on
// the site is forest or tropical timber architecture so it reads as one place
// (Alibaug), never alpine or generic hotel stock.
export const photos = {
  hero: "https://images.unsplash.com/photo-1748751614735-0a8d3141c281?q=80&w=2400&auto=format&fit=crop",
  forestPath: "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=1600&auto=format&fit=crop",
  timberInterior: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1800&auto=format&fit=crop",
};

// Shared by the hero quick-check and the contact form so both offer the same choices.
export const guestOptions = [
  { value: "1 Guest", label: "1 guest · Solo" },
  { value: "2 Guests", label: "2 guests · Couple" },
  { value: "3 Guests", label: "3 guests" },
  { value: "4-5 Guests", label: "4–5 guests · Family" },
  { value: "6-10 Guests", label: "6–10 guests · Villa party" },
];

export type RoomCategory = {
  slug: string;
  name: string;
  categoryTag: string;
  isCrownJewel?: boolean;
  tagline: string;
  description: string;
  price: number;
  size: string;
  sleeps: string;
  bedType: string;
  view: string;
  amenities: string[];
  features: string[];
  image: string;
  secondaryImage?: string;
};

export const rooms: RoomCategory[] = [
  {
    slug: "forest-chalet",
    name: "Forest Chalet",
    categoryTag: "Crown Jewel • Highest Category",
    isCrownJewel: true,
    tagline: "Suspended amidst the forest canopy with panoramic glass & private sundeck",
    description:
      "Our most exclusive architectural masterpiece. Elevated among ancient trees, each standalone Forest Chalet features towering vaulted ceilings, raw Scandinavian timber craftsmanship, expansive floor-to-ceiling glass walls, a private cantilevered forest deck, an open-air soaking bath, and dedicated butler concierge service.",
    price: 14500,
    size: "880 sq.ft",
    sleeps: "2 Adults (+ 1 Child)",
    bedType: "California King Handcrafted Bed",
    view: "360° Uninterrupted Forest Canopy",
    amenities: [
      "Panoramic glass forest walls",
      "Private cantilevered timber deck",
      "Open-air forest soaking tub",
      "Raindance outdoor shower",
      "Dedicated 24/7 chalet butler",
      "Curated artisanal forest mini-bar",
      "In-chalet champagne breakfast",
      "Starlink high-speed Wi-Fi",
    ],
    features: [
      "Highest room category on property",
      "Total privacy shrouded by tall trees",
      "Acoustic insulation & whisper-quiet AC",
      "Custom brass and teak wood accents",
    ],
    image:
      "https://images.unsplash.com/photo-1652103714768-5648e7aac5a8?q=80&w=1800&auto=format&fit=crop",
    secondaryImage:
      "https://images.unsplash.com/photo-1767324672978-f26a05319e63?q=80&w=1800&auto=format&fit=crop",
  },
  {
    slug: "villa-4bhk",
    name: "Villa 4BHK",
    categoryTag: "Grand Private Estate",
    tagline: "Sprawling 4-bedroom private estate with secluded forest lawn & private lounge",
    description:
      "A lavish private sanctuary created for multi-generational families and close celebrations. Spanning over 3,200 sq.ft, this standalone villa features four expansive ensuite bedrooms, a grand double-height living parlor, dining pavilion, private forest garden lawn, and an exclusive poolside lounge.",
    price: 32000,
    size: "3,200 sq.ft",
    sleeps: "Up to 10 Guests (4 Suites)",
    bedType: "4 King Master Suites",
    view: "Private Forest Estate & Manicured Lawn",
    amenities: [
      "4 Ensuite master bedrooms",
      "Expansive central living pavilion",
      "Private forest lawn & outdoor lounge",
      "Dedicated villa attendant & chef",
      "Barbecue & bonfire lawn setup",
      "Private dining area for 10",
      "Direct pool & sun deck access",
      "Full pantry & espresso bar",
    ],
    features: [
      "Exclusive gated privacy within resort",
      "Balconies & forest views from every bedroom",
      "State-of-the-art audio visual lounge",
      "Priority check-in & speedboat transfers",
    ],
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1800&auto=format&fit=crop",
    secondaryImage:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1800&auto=format&fit=crop",
  },
  {
    slug: "two-bed-suite",
    name: "Two Bed Suite",
    categoryTag: "2 BHK Family Haven",
    tagline: "Two interconnected luxury master bedrooms connected by an airy forest parlor",
    description:
      "Generously designed for families or friends traveling together. The Two Bed Suite provides the perfect balance of togetherness and private retreat, featuring two private master suites, an expansive central lounge, and wide sliding glass doors framing sweeping forest panoramas.",
    price: 11000,
    size: "1,150 sq.ft",
    sleeps: "4 to 5 Guests",
    bedType: "2 King Plush Beds",
    view: "Dual-Aspect Lush Forest Panorama",
    amenities: [
      "2 Separate master bedrooms",
      "Shared central forest parlor",
      "Oversized double viewing balconies",
      "2 Luxury ensuite bathrooms",
      "Artisanal tea & coffee bar",
      "Complimentary gourmet breakfast",
      "High-speed optical Wi-Fi",
      "In-suite dining service",
    ],
    features: [
      "Double wardrobe & dressing zones",
      "Interconnected layout with private doors",
      "Lush foliage directly outside windows",
      "Premium organic bath amenities",
    ],
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1800&auto=format&fit=crop",
    secondaryImage:
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=1800&auto=format&fit=crop",
  },
  {
    slug: "one-bed-suite",
    name: "One Bed Suite",
    categoryTag: "1 BHK Forest Suite",
    tagline: "Spacious private suite featuring a distinct living parlor and canopy balcony",
    description:
      "An intimate yet grand retreat for couples or solo rejuvenators. Featuring a dedicated living room with cozy reading nooks, an opulent master bedroom, and a deep private sit-out balcony that gazes directly into the verdant tree canopy.",
    price: 7800,
    size: "680 sq.ft",
    sleeps: "2 to 3 Guests",
    bedType: "1 Grand King Bed + Daybed",
    view: "Deep Forest Canopy & Tree Line",
    amenities: [
      "Separate living lounge & parlor",
      "Private deep forest sit-out balcony",
      "Walk-in dressing & rain shower",
      "Organic botanical toiletries",
      "Smart TV with streaming apps",
      "Complimentary daily breakfast",
      "High-speed Wi-Fi",
      "Plush cotton bathrobes & slippers",
    ],
    features: [
      "Generous architectural proportions",
      "Warm teak and neutral linen styling",
      "Floor-to-ceiling glass picture framing",
      "Quiet zone away from common pathways",
    ],
    image:
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1800&auto=format&fit=crop",
    secondaryImage:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1800&auto=format&fit=crop",
  },
  {
    slug: "deluxe-room",
    name: "Deluxe Room",
    categoryTag: "Forest View Deluxe",
    tagline: "Serene nature-immersed room with private garden patio and organic textures",
    description:
      "Intelligently appointed and immersed in natural quietude. The Deluxe Room features polished stone floors, warm timber millwork, and expansive windows that look straight out into the resort's lush forest grove.",
    price: 5500,
    size: "420 sq.ft",
    sleeps: "2 Guests",
    bedType: "1 King or Twin Plush Beds",
    view: "Verdant Forest Garden View",
    amenities: [
      "Forest-facing picture windows",
      "Private ground garden patio",
      "Spacious marble rain shower",
      "Artisanal coffee & tea kettle",
      "High-speed Wi-Fi access",
      "Silent inverter air conditioning",
      "Farm-fresh breakfast included",
      "Daily forest housekeeping",
    ],
    features: [
      "Direct ground garden access",
      "Earthy neutral minimalism",
      "Pure cotton luxury linens",
      "Close to swimming pool & dining bistro",
    ],
    image:
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=1800&auto=format&fit=crop",
    secondaryImage:
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=1800&auto=format&fit=crop",
  },
];

export const experienceHighlights = [
  {
    title: "Forest Canopy Pool",
    category: "Relaxation",
    description:
      "A serene turquoise pool bordered by towering teak and mango trees, sun loungers, and dappled emerald shade.",
    image:
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1400&auto=format&fit=crop",
  },
  {
    title: "The Forest Bistro",
    category: "Gastronomy",
    description:
      "Open-air dining celebrating authentic Konkani seafood, wood-fired coastal grills, and fresh organic garden greens.",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1400&auto=format&fit=crop",
  },
  {
    title: "Starlit Bonfires & Acoustics",
    category: "Evenings",
    description:
      "Nightly gatherings around stone fire pits under unpolluted starry skies, serenaded by gentle forest breezes.",
    image:
      "https://images.unsplash.com/photo-1525811902-f2342640856e?q=80&w=1400&auto=format&fit=crop",
  },
  {
    title: "Nature Trails & Birding",
    category: "Discovery",
    description:
      "Guided morning walks through the revitalized forest grounds, spotting native hornbills, kingfishers, and butterflies.",
    image:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=1400&auto=format&fit=crop",
  },
];

export const amenitiesList = [
  {
    name: "Canopy Swimming Pool",
    desc: "Sun deck & loungers under trees",
    icon: "waves",
  },
  {
    name: "Forest Dining Bistro",
    desc: "Authentic coastal & continental cuisine",
    icon: "utensils",
  },
  {
    name: "High-Speed Wi-Fi",
    desc: "Starlink & optical fiber across grounds",
    icon: "wifi",
  },
  {
    name: "Bonfire & Lawn Lounge",
    desc: "Stone fire pits & acoustic evenings",
    icon: "flame",
  },
  {
    name: "Mandwa Ferry Pickups",
    desc: "Speedboat & Ro-Pax car transfers",
    icon: "ship",
  },
  {
    name: "In-Chalet Butler Service",
    desc: "Exclusive for Forest Chalet & Villa",
    icon: "bell",
  },
  {
    name: "EV Charging Station",
    desc: "Fast EV chargers for your journey",
    icon: "zap",
  },
  {
    name: "100% Power Backup",
    desc: "Uninterrupted AC & quiet comfort",
    icon: "shield-check",
  },
];

// Six images, in the order the bento grid expects (see Gallery.tsx).
export const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1652103714768-5648e7aac5a8?q=80&w=1600&auto=format&fit=crop",
    caption: "The A-frame Forest Chalet rising from the undergrowth",
    tag: "Chalet",
  },
  {
    src: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1400&auto=format&fit=crop",
    caption: "Forest canopy swimming pool surrounded by nature",
    tag: "Pool",
  },
  {
    src: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1400&auto=format&fit=crop",
    caption: "Timber floors and forest light in the Two Bed Suite",
    tag: "Interior",
  },
  {
    src: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1400&auto=format&fit=crop",
    caption: "The private 4BHK Forest Villa with sundeck",
    tag: "Villa",
  },
  {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1400&auto=format&fit=crop",
    caption: "Alfresco dining under the ancient trees",
    tag: "Dining",
  },
  {
    src: "https://images.unsplash.com/photo-1595600984886-c47f639dac1c?q=80&w=1600&auto=format&fit=crop",
    caption: "Stilted timber cabins glowing at dusk",
    tag: "Chalet",
  },
];

export const nearbyPlaces = [
  {
    name: "Mandwa Jetty",
    distance: mandwaDriveTime,
    detail: "Speedboats & M2M Ferries from Gateway of India, Mumbai",
  },
  {
    name: "Kihim Beach",
    distance: "7 mins",
    detail: "Lush shoreline, coconut woods & tranquil sunsets",
  },
  {
    name: "Awas Beach",
    distance: "10 mins",
    detail: "Secluded golden sand beach, ideal for quiet morning walks",
  },
  {
    name: "Alibaug Town & Kolaba Fort",
    distance: "18 mins",
    detail: "Historic sea fort, local spice bazaars and coastal shopping",
  },
  {
    name: "Varsoli Beach",
    distance: "14 mins",
    detail: "Watersports, coastal shacks, and long white sand stretch",
  },
];

export type ScrollWorldScene = {
  id: string;
  label: string;
  chapter: string;
  eyebrow: string;
  title: string;
  body: string;
  accent: string;
  still: string;
  clip?: string;
  tags: string[];
  cta?: {
    primary: { label: string; href: string };
    secondary?: { label: string; href: string };
  };
};

export const scrollWorldScenes: ScrollWorldScene[] = [
  {
    id: "canopy-arrival",
    label: "Canopy Arrival",
    chapter: "01",
    eyebrow: "Alibaug Forest Sanctuary",
    title: "Where the forest canopy cradles quiet luxury.",
    body: "Just 35–40 minutes from Mandwa Jetty. Cross the gateway of living teak and mango groves, leaving urban rush behind for pure sanctuary silence.",
    accent: "#c29d59",
    still: "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=1800&auto=format&fit=crop",
    tags: ["35 Mins from Mandwa", "Ancient Forest Grove", "Zero City Noise"],
    cta: {
      primary: { label: "Explore The Realm", href: "#world" },
      secondary: {
        label: "Reserve A Stay",
        href: waLink("Hi Saya Forest Resort! I would like to inquire about room availability."),
      },
    },
  },
  {
    id: "forest-chalet",
    label: "The Forest Chalet",
    chapter: "02",
    eyebrow: "Crown Jewel • Highest Category",
    title: "Suspended amidst living tree branches.",
    body: "Our architectural masterpiece. Elevated on timber stilts among ancient foliage with 360° glass walls, private cantilevered sundeck, and open-air soaking tub.",
    accent: "#d8b87a",
    still: "https://images.unsplash.com/photo-1652103714768-5648e7aac5a8?q=80&w=1800&auto=format&fit=crop",
    tags: ["Panoramic Glass Walls", "Cantilevered Timber Deck", "Open-Air Soaking Tub", "24/7 Butler"],
    cta: {
      primary: { label: "Discover Chalet", href: "#chalets" },
      secondary: {
        label: "Book Chalet on WhatsApp",
        href: waLink("Hi! I am interested in reserving the Forest Chalet at Saya Forest Resort."),
      },
    },
  },
  {
    id: "grand-villa",
    label: "Grand Villa 4BHK",
    chapter: "03",
    eyebrow: "Private Family Estate",
    title: "3,200 sq.ft of secluded grandeur.",
    body: "Four ensuite master bedrooms, double-height living parlor, and a private forest lawn curated for family milestones and celebrations.",
    accent: "#8ea895",
    still: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1800&auto=format&fit=crop",
    tags: ["4 Ensuite Bedrooms", "Private Lawn Lounge", "Dedicated Villa Attendant", "Up to 10 Guests"],
    cta: {
      primary: { label: "View Villa Details", href: "#room-villa-4bhk" },
      secondary: {
        label: "Reserve 4BHK Villa",
        href: waLink("Hi! I would like to enquire about the 4BHK Villa at Saya Forest Resort."),
      },
    },
  },
  {
    id: "canopy-pool-bistro",
    label: "Waters & Dining",
    chapter: "04",
    eyebrow: "Gastronomy & Rejuvenation",
    title: "Dappled light across turquoise waters.",
    body: "Immerse in the canopy pool under towering teak foliage, then savor wood-fired coastal grills, fresh Konkani seafood, and organic farm greens at the Bistro.",
    accent: "#38bdf8",
    still: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1800&auto=format&fit=crop",
    tags: ["Canopy Pool", "Coastal Konkani Bistro", "Wood-fired Grills"],
    cta: {
      primary: { label: "Explore Amenities", href: "#experience" },
      secondary: {
        label: "View Culinary Menu",
        href: waLink("Hi! Please share the dining menu and pool timings for Saya Forest Resort."),
      },
    },
  },
  {
    id: "starlit-bonfire",
    label: "Starlit Evenings",
    chapter: "05",
    eyebrow: "Evenings Under The Canopy",
    title: "Firelight, quiet acoustics, and starry skies.",
    body: "As twilight blankets the trees, gather around stone fire pits. Far away from city glare, the Alibaug night sky unfolds in crystal brilliance.",
    accent: "#f59e0b",
    still: "https://images.unsplash.com/photo-1595600984886-c47f639dac1c?q=80&w=1800&auto=format&fit=crop",
    tags: ["Stone Fire Pits", "Acoustic Evenings", "Dark-Sky Stargazing", "Bespoke Celebrations"],
    cta: {
      primary: { label: "Plan Your Escape", href: "#contact" },
      secondary: {
        label: "WhatsApp Front Desk",
        href: waLink("Hi! I want to check availability for this weekend at Saya Forest Resort."),
      },
    },
  },
];

