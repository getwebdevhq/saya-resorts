// -----------------------------------------------------------------------
// Single source of truth for SAYA Forest Resort, Alibaug
// -----------------------------------------------------------------------

export const property = {
  name: "Saya Forest Resort",
  subtitle: "Alibaug",
  fullName: "Saya Forest Resort, Alibaug",
  tagline: "Where the forest canopy cradles quiet luxury.",
  taglineLong:
    "A serene forest sanctuary in Alibaug. Every room opens up to living forest vistas, crowned by our signature Forest Suites.",
  location: "Alibaug, Maharashtra",
  address: "Saya Forest Resort, Chondi-Kihim Road, Alibaug, Maharashtra 402201",
  phone: "+91 98199 78008",
  whatsappNumber: "919819978008",
  email: "Connect@sayaforestresort.com",
  logo: "/images/saya-logo.png",
  wordmark: "/images/saya-wordmark.png",
  coordinates: "18°42'17.03\"N 72°56'34.58\"E",
  mapsEmbedSrc:
    "https://www.google.com/maps?q=18.704731,72.942939&z=15&output=embed",
  mapsLink: "https://www.google.com/maps/search/?api=1&query=18.704731,72.942939",
  instagram: "https://instagram.com/sayaforestresort",
};

export function waLink(message: string) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${property.whatsappNumber}?text=${encoded}`;
}

// Short labels so the pill navigation fits on one line at every width.
export const nav = [
  { label: "Story", href: "#story" },
  { label: "Suites", href: "#forest-suites" },
  { label: "Stays", href: "#rooms" },
  { label: "Experience", href: "#experience" },
  { label: "Gallery", href: "#gallery" },
  { label: "Location", href: "#location" },
  { label: "Contact", href: "#contact" },
];

// Drive time from Mandwa Jetty — keep every mention of it in sync with this.
export const mandwaDriveTime = "30–35 mins";

// Standalone photography used outside the room / gallery data. Everything uses
// real photography from Saya Forest Resort in Alibaug.
export const photos = {
  hero: "/images/categories/sereno-villa/villa-panoramic-bedroom.jpg",
  forestPath: "/images/categories/forest-suite/canopy-balcony.jpg",
  timberInterior: "/images/categories/forest-suite/canopy-bedroom-deck.jpg",
};

// Shared by the hero quick-check and the contact form so both offer the same choices.
export const guestOptions = [
  { value: "1 Guest", label: "1 guest · Solo" },
  { value: "2 Guests", label: "2 guests · Couple" },
  { value: "3 Guests", label: "3 guests" },
  { value: "4-5 Guests", label: "4–5 guests · Family" },
  { value: "6-10 Guests", label: "6–10 guests · Villa party" },
];

export type RoomPhoto = {
  src: string;
  caption: string;
};

export type RoomCategory = {
  slug: string;
  name: string;
  categoryTag: string;
  isCrownJewel?: boolean;
  tagline: string;
  description: string;
  size: string;
  sleeps: string;
  bedType: string;
  view: string;
  amenities: string[];
  features: string[];
  image: string;
  secondaryImage?: string;
  gallery: RoomPhoto[];
};

export const rooms: RoomCategory[] = [
  {
    slug: "forest-suite",
    name: "Forest Suite",
    categoryTag: "Crown Jewel • Highest Category",
    isCrownJewel: true,
    tagline: "Suspended amidst the forest canopy with panoramic glass & private sundeck",
    description:
      "Our most exclusive architectural masterpiece. Elevated among ancient trees, each standalone Forest Suite features towering vaulted ceilings, raw Scandinavian timber craftsmanship, expansive floor-to-ceiling glass walls, a private cantilevered forest deck, and an open-air soaking bath.",
    size: "880 sq.ft",
    sleeps: "2 Adults (+ 1 Child)",
    bedType: "California King Handcrafted Bed",
    view: "360° Uninterrupted Forest Canopy",
    amenities: [
      "Panoramic glass forest walls",
      "Private cantilevered timber deck",
      "Open-air forest soaking tub",
      "Raindance outdoor shower",
      "Complimentary daily forest breakfast",
      "Curated artisanal forest mini-bar",
      "In-suite champagne breakfast",
      "Starlink high-speed Wi-Fi",
    ],
    features: [
      "Highest room category on property",
      "Total privacy shrouded by tall trees",
      "Acoustic insulation & whisper-quiet AC",
      "Custom brass and teak wood accents",
    ],
    image: "/images/categories/forest-suite/canopy-bedroom-deck.jpg",
    secondaryImage: "/images/categories/forest-suite/canopy-balcony.jpg",
    gallery: [
      {
        src: "/images/categories/forest-suite/canopy-bedroom-deck.jpg",
        caption: "Timber-ceiling suite opening directly onto the forest canopy",
      },
      {
        src: "/images/categories/forest-suite/canopy-balcony.jpg",
        caption: "Private balcony overlooking lush green trees and the Alibaug hills",
      },
      {
        src: "/images/categories/forest-suite/twin-window-suite.jpg",
        caption: "Dual-aspect glass windows wrapping the bedroom in greenery",
      },
      {
        src: "/images/categories/forest-suite/garden-glass-bedroom.jpg",
        caption: "Sunlit corner glass bedroom opening onto the forest grounds",
      },
      {
        src: "/images/categories/forest-suite/soaking-bath.jpg",
        caption: "",
      },
    ],
  },
  {
    slug: "sereno-villa",
    name: "Sereno Villa",
    categoryTag: "Grand 3BHK Estate",
    tagline: "Sprawling 3-bedroom private estate with secluded forest lawn & private lounge",
    description:
      "A lavish private sanctuary created for multi-generational families and close celebrations. Spanning over 3,200 sq.ft, this standalone villa features three expansive ensuite bedrooms, a grand double-height living parlor, dining pavilion, private forest garden lawn, and an exclusive poolside lounge.",
    size: "3,200 sq.ft",
    sleeps: "Up to 8 Guests (3 Suites)",
    bedType: "3 King Master Suites",
    view: "Private Forest Estate & Manicured Lawn",
    amenities: [
      "3 Ensuite master bedrooms",
      "Expansive central living pavilion",
      "Private forest lawn & outdoor lounge",
      "Dedicated villa attendant & chef",
      "Barbecue & bonfire lawn setup",
      "Private dining area for 8",
      "Direct pool & sun deck access",
      "Full pantry & espresso bar",
    ],
    features: [
      "Exclusive gated privacy within resort",
      "Balconies & forest views from every bedroom",
      "State-of-the-art audio visual lounge",
      "Priority check-in & speedboat transfers",
    ],
    image: "/images/categories/sereno-villa/villa-exterior.jpg",
    secondaryImage: "/images/categories/sereno-villa/villa-panoramic-bedroom.jpg",
    gallery: [
      {
        src: "/images/categories/sereno-villa/villa-exterior.jpg",
        caption: "Sereno Villa — two-storey private estate surrounded by mango trees",
      },
      {
        src: "/images/categories/sereno-villa/villa-panoramic-bedroom.jpg",
        caption: "Panoramic corner-glass master suite overlooking the hills",
      },
      {
        src: "/images/resort/pool-deck.jpg",
        caption: "Poolside sun deck framed by lush mango trees",
      },
      {
        src: "/images/categories/sereno-villa/villa-living-parlor.jpg",
        caption: "Spacious ground-floor living parlor for family gatherings",
      },
      {
        src: "/images/categories/sereno-villa/villa-dining.jpg",
        caption: "Private dining pavilion and pantry lounge",
      },
      {
        src: "/images/categories/sereno-villa/villa-vaulted-suite.jpg",
        caption: "Vaulted bedroom opening onto a canopy-facing balcony",
      },
      {
        src: "/images/categories/sereno-villa/villa-canopy-balcony.jpg",
        caption: "Upper verandah with lantern light and forest views",
      },
      {
        src: "/images/categories/sereno-villa/villa-upper-lounge.jpg",
        caption: "Upstairs reading and conversation lounge",
      },
      {
        src: "/images/categories/sereno-villa/villa-bedroom-garden.jpg",
        caption: "Garden-facing guest bedroom with crisp white linens",
      },
      {
        src: "/images/categories/sereno-villa/villa-soaking-bath.jpg",
        caption: "",
      },
      {
        src: "/images/categories/sereno-villa/villa-bath.jpg",
        caption: "",
      },
    ],
  },
  {
    slug: "one-bed-suite",
    name: "Privè Suite",
    categoryTag: "1 BHK Private Suite",
    tagline: "Spacious private suite featuring a distinct living parlor and canopy balcony",
    description:
      "An intimate yet grand retreat for couples or solo rejuvenators. Featuring a dedicated living room with cozy reading nooks, an opulent master bedroom, and a deep private sit-out balcony that gazes directly into the verdant tree canopy.",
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
    image: "/images/categories/prive-suite/prive-bedroom.jpg",
    secondaryImage: "/images/categories/prive-suite/prive-living-lounge.jpg",
    gallery: [
      {
        src: "/images/categories/prive-suite/prive-bedroom.jpg",
        caption: "Privè Suite master bedroom with botanical accent wall",
      },
      {
        src: "/images/categories/prive-suite/prive-living-lounge.jpg",
        caption: "Dedicated private living parlor with velvet seating",
      },
      {
        src: "/images/categories/prive-suite/prive-master-bed.jpg",
        caption: "Warm ambient lighting and signature Saya linens",
      },
      {
        src: "/images/categories/prive-suite/prive-bath.jpg",
        caption: "",
      },
    ],
  },
  {
    slug: "deluxe-room",
    name: "Grove Cottages",
    categoryTag: "Forest View Deluxe",
    tagline: "Serene nature-immersed room with private garden patio and organic textures",
    description:
      "Intelligently appointed and immersed in natural quietude. Grove Cottages feature polished stone floors, warm timber millwork, and expansive windows that look straight out into the resort's lush forest grove.",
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
    image: "/images/categories/groove-cottages/cottage-king-bed.jpg",
    secondaryImage: "/images/categories/groove-cottages/cottage-suite-view.jpg",
    gallery: [
      {
        src: "/images/categories/groove-cottages/cottage-king-bed.jpg",
        caption: "Grove Cottage king bed with monogrammed Saya linens",
      },
      {
        src: "/images/categories/groove-cottages/cottage-suite-view.jpg",
        caption: "Textured olive accent wall and warm wood millwork",
      },
      {
        src: "/images/categories/groove-cottages/cottage-bedroom.jpg",
        caption: "Spacious cottage interior with soft cove ceiling lighting",
      },
      {
        src: "/images/categories/groove-cottages/cottage-bath.jpg",
        caption: "",
      },
    ],
  },
];

export type ExperienceHighlight = {
  title: string;
  category: string;
  description: string;
  image: string;
  video?: string;
};

export const experienceHighlights: ExperienceHighlight[] = [
  {
    title: "Forest Canopy Pool",
    category: "Relaxation",
    description:
      "A serene turquoise pool bordered by towering teak and mango trees, sun loungers, and dappled emerald shade.",
    image: "/images/resort/pool-deck.jpg",
    video: "/videos/forest-canopy-pool.mp4",
  },
  {
    title: "The Forest Bistro",
    category: "Gastronomy",
    description:
      "Warm timber-roofed dining celebrating authentic Konkani seafood, wood-fired coastal grills, and fresh organic garden greens.",
    image: "/images/resort/forest-bistro.jpg",
  },
  {
    title: "The Forest Nook",
    category: "Games & Leisure",
    description:
      "A breezy hillside games terrace with billiards, foosball, chess, and carrom overlooking the surrounding hills.",
    image: "/images/resort/forest-nook.jpg",
  },
  {
    title: "Scenic Canopy Vistas",
    category: "Discovery",
    description:
      "Golden sunrises, twilight skies, and unhurried morning moments framed by the Alibaug forest hills.",
    image: "/images/resort/golden-horizon.jpg",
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
    name: "100% Power Backup",
    desc: "Uninterrupted AC & quiet comfort",
    icon: "shield-check",
  },
];

// Ten real property photos arranged to fill the 4-column bento grid cleanly (see Gallery.tsx).
export const galleryImages = [
  {
    src: "/images/categories/forest-suite/canopy-bedroom-deck.jpg",
    caption: "Forest Suite opening onto a sunlit mango-tree canopy balcony",
    tag: "Forest Suite",
  },
  {
    src: "/images/resort/pool-deck.jpg",
    caption: "Forest canopy swimming pool and shaded lounge deck",
    tag: "Pool",
  },
  {
    src: "/images/resort/forest-bistro.jpg",
    caption: "Warm evening dining inside The Forest Bistro",
    tag: "Forest Bistro",
  },
  {
    src: "/images/resort/forest-nook.jpg",
    caption: "The Forest Nook hillside terrace with billiards, foosball, chess & carrom",
    tag: "The Forest Nook",
  },
  {
    src: "/images/resort/sunset-balcony.jpg",
    caption: "Twilight over the forest canopy from our lantern-lit verandah",
    tag: "Scenic Views",
  },
  {
    src: "/images/categories/sereno-villa/villa-exterior.jpg",
    caption: "The two-storey Sereno Villa surrounded by lush coastal foliage",
    tag: "Sereno Villa",
  },
  {
    src: "/images/categories/prive-suite/prive-living-lounge.jpg",
    caption: "Privè Suite private living parlor with velvet lounge seating",
    tag: "Privè Suite",
  },
  {
    src: "/images/categories/groove-cottages/cottage-king-bed.jpg",
    caption: "Grove Cottages signature king bed and botanical drapes",
    tag: "Grove Cottages",
  },
  {
    src: "/images/resort/golden-horizon.jpg",
    caption: "Golden sunrise and mist drifting across the Alibaug hills",
    tag: "Scenic Views",
  },
  {
    src: "/images/categories/sereno-villa/villa-panoramic-bedroom.jpg",
    caption: "Sereno Villa panoramic glass suite framing the Alibaug hills",
    tag: "Sereno Villa",
  },
];

export const nearbyPlaces = [
  {
    name: "Kanakeshwar Forest & Temple",
    distance: "12–15 mins",
    detail: "~6.5 km · Scenic hilltop shrine, forest steps & panoramic hill views",
  },
  {
    name: "Kihim Beach",
    distance: "15–20 mins",
    detail: "~9 km · Lush shoreline, coconut woods & tranquil sunsets",
  },
  {
    name: "Alibaug Town & Kolaba Fort",
    distance: "20–25 mins",
    detail: "~12.5 km · Historic sea fort, local spice bazaars & coastal shopping",
  },
  {
    name: "Varsoli Beach",
    distance: "20–25 mins",
    detail: "~13 km · Watersports, coastal shacks & long white sand stretch",
  },
  {
    name: "Awas Beach",
    distance: "20–25 mins",
    detail: "~14 km · Secluded golden sand beach, ideal for quiet morning walks",
  },
  {
    name: "Mandwa Jetty",
    distance: mandwaDriveTime,
    detail: "~19 km · Speedboats & M2M Ferries from Gateway of India, Mumbai",
  },
];


