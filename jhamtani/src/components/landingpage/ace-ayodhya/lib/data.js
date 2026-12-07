// All text and image paths live here. Real high-resolution assets from /public/images
export const img = {
  hero: "/assets/landingpage/ace-ayodhya/hero.webp",
  tower: "/assets/landingpage/ace-ayodhya/thought_1.webp",
  planning: "/assets/landingpage/ace-ayodhya/highlight_1.webp",
  private: "/assets/landingpage/ace-ayodhya/highlight_2.webp",
  wellbeing: "/assets/landingpage/ace-ayodhya/highlight_3.webp",
  courtyard: "/assets/landingpage/ace-ayodhya/gallery/the-grand-courtyard.webp",
  lounge: "/assets/landingpage/ace-ayodhya/gallery/the-indoor-play-lounge.webp",
  studio: "/assets/landingpage/ace-ayodhya/gallery/the-little-explorers-studio.webp",
  divine: "/assets/landingpage/ace-ayodhya/gallery/divine-tranquility.webp",
  court: "/assets/landingpage/ace-ayodhya/gallery/the-court-in-the-sky.webp",
  wellnessCourt: "/assets/landingpage/ace-ayodhya/gallery/the-wellness-court.webp",
  wellnessStudio: "/assets/landingpage/ace-ayodhya/gallery/the-wellness-studio.webp",
  playGarden: "/assets/landingpage/ace-ayodhya/gallery/childrens-play-garden.webp",
  kitchen: "/assets/landingpage/ace-ayodhya/gallery/the-elegant-kitchen.webp",
  living: "/assets/landingpage/ace-ayodhya/gallery/the-living-lounge.webp",
  openAir: "/assets/landingpage/ace-ayodhya/gallery/the-open-air-lounge.webp",
  logo: "/assets/landingpage/ace-ayodhya/logo_1.webp",
  qr: "/assets/landingpage/ace-ayodhya/rera.webp",
  stamp: "/assets/landingpage/ace-ayodhya/rera-stamp.webp",
};

export const heroBanners = [
  {
    src: "/assets/landingpage/ace-ayodhya/hero.webp",
    alt: "Ace Ayodhya luxury residential towers in Thergaon Pune",
    titleLine1: "Choose",
    titleLine2: "Sukoon.",
    subtitle: "Ace Ayodhya Towers",
    hasOverlayText: true,
  },
  {
    src: "/assets/landingpage/ace-ayodhya/RS-Ayodhya-Desktop-banner.webp",
    alt: "Ranveer Singh for Ace Ayodhya - Choose Sukoon",
    titleLine1: "",
    titleLine2: "",
    subtitle: "Choose Sukoon",
    hasOverlayText: false,
  },
];

export const contact = {
  sitePhone: "+91 73533 00533",
  whatsapp: "917353300533", // confirm this number is on WhatsApp
  officePhone: "+91 7447447669",
  email: "enquiry@jhamtani.com",
  rera: "PR1261012600416",
  reraPhase2: "PR1261012601265",
  reraUrl: "https://maharera.mahaonline.gov.in",
  site: "CTS No, Ace Ayodhya, Near Dange Chowk, On Aundh-Ravet BRTS Road, Sr. No. 15/1/A (P), 15/1C/1 (P, 2839 (P, Thergaon, Maharashtra 411033",
  office: "Office No. 1303/1309, Nandan Probiz, Balewadi High St., Baner, Pune, Maharashtra 411045",
};

export const nav = ["Overview", "XO Series", "Floor Plans", "Walkthrough", "Our Projects", "Our Associates"];

export const highlights = [
  { key: "planning", title: "Purposeful Planning", text: "Well-proportioned homes designed around light, privacy and everyday ease.", tint: "#8a4b2a" },
  { key: "private", title: "Private, Yet Connected", text: "Personal spaces complemented by settings to meet, gather and belong.", tint: "#2f5a4c" },
  { key: "wellbeing", title: "Well-Being, Built In", text: "Wellness, recreation and leisure spaces designed for every generation.", tint: "#27566b" },
];

export const amenityColumns = [
  [
    {
      name: "Creche",
      category: "Kids & Family",
      src: "/assets/landingpage/ace-ayodhya/gallery/the-little-explorers-studio.webp",
      fallback: "/assets/landingpage/ace-ayodhya/gallery/the-little-explorers-studio.webp",
      desc: "Safe, engaging indoor creche and kids activity room",
    },
    {
      name: "Rock Climbing Wall",
      category: "Adventure & Kids",
      src: "https://images.unsplash.com/photo-1641075016254-c4227db1d1eb?auto=format&fit=crop&w=900&q=80",
      fallback: "/assets/landingpage/ace-ayodhya/gallery/childrens-play-garden.webp",
      desc: "Textured climbing wall with colorful ergonomic holds",
    },
    {
      name: "Recreational Hall",
      category: "Social Space",
      src: "https://images.unsplash.com/photo-1712314947761-a8d718bd8c32?auto=format&fit=crop&w=900&q=80",
      fallback: "/assets/landingpage/ace-ayodhya/gallery/the-living-lounge.webp",
      desc: "Grand indoor hall for community gatherings and celebrations",
    },
    {
      name: "Amphitheater",
      category: "Outdoor Leisure",
      src: "https://commons.wikimedia.org/wiki/Special:FilePath/English_garden_amphitheatre.jpg?width=900",
      fallback: "/assets/landingpage/ace-ayodhya/gallery/the-grand-courtyard.webp",
      desc: "Open-air tiered amphitheater surrounded by lush greenery",
    },
    {
      name: "Outdoor Gym",
      category: "Fitness",
      src: "https://commons.wikimedia.org/wiki/Special:FilePath/Outdoor-gym.jpg?width=900",
      fallback: "/assets/landingpage/ace-ayodhya/gallery/the-wellness-court.webp",
      desc: "Open-air fitness and calisthenics workout stations",
    },
    {
      name: "Zumba & Aerobics Area",
      category: "Fitness",
      src: "https://images.unsplash.com/photo-1524594152303-9fd13543fe6e?auto=format&fit=crop&w=900&q=80",
      fallback: "/assets/landingpage/ace-ayodhya/gallery/the-wellness-studio.webp",
      desc: "Dedicated studio for high-energy Zumba and aerobics sessions",
    },
    {
      name: "Cafeteria",
      category: "Dining & Leisure",
      src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=80",
      fallback: "/assets/landingpage/ace-ayodhya/gallery/the-elegant-kitchen.webp",
      desc: "Cozy indoor clubhouse cafeteria for coffee and conversations",
    },
    {
      name: "Poker",
      category: "Indoor Recreation",
      src: "https://images.unsplash.com/photo-1512767254318-423c816efbf3?auto=format&fit=crop&w=900&q=80",
      fallback: "/assets/landingpage/ace-ayodhya/gallery/the-indoor-play-lounge.webp",
      desc: "Exclusive card and poker table lounge for evenings",
    },
    {
      name: "Pool Table",
      category: "Indoor Recreation",
      src: "/assets/landingpage/ace-ayodhya/gallery/the-indoor-play-lounge.webp",
      fallback: "/assets/landingpage/ace-ayodhya/gallery/the-indoor-play-lounge.webp",
      desc: "Luxury billiards and pool table inside the clubhouse lounge",
    },
    {
      name: "Squash Court",
      category: "Sports & Fitness",
      src: "https://commons.wikimedia.org/wiki/Special:FilePath/Glass_Squash_Court.JPG?width=900",
      fallback: "/assets/landingpage/ace-ayodhya/gallery/the-court-in-the-sky.webp",
      desc: "Professional-grade indoor squash court with maple flooring",
    },
    {
      name: "Box Cricket",
      category: "Sports & Fitness",
      src: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=900&q=80",
      fallback: "/assets/landingpage/ace-ayodhya/gallery/the-court-in-the-sky.webp",
      desc: "Enclosed turf arena designed for box cricket matches",
    },
  ],
  [
    {
      name: "Sandpit",
      category: "Kids & Family",
      src: "https://commons.wikimedia.org/wiki/Special:FilePath/Sandbox.jpg?width=900",
      fallback: "/assets/landingpage/ace-ayodhya/gallery/childrens-play-garden.webp",
      desc: "Clean, safe outdoor sandpit for sensory kids play",
    },
    {
      name: "Children's Play Area",
      category: "Kids & Family",
      src: "/assets/landingpage/ace-ayodhya/gallery/childrens-play-garden.webp",
      fallback: "/assets/landingpage/ace-ayodhya/gallery/childrens-play-garden.webp",
      desc: "Vibrant outdoor play garden with slides and swings",
    },
    {
      name: "Swimming Pool",
      category: "Aqua Leisure",
      src: "https://images.unsplash.com/photo-1700219447843-d9fafce8143f?auto=format&fit=crop&w=900&q=80",
      fallback: "/assets/landingpage/ace-ayodhya/gallery/the-grand-courtyard.webp",
      desc: "Resort-style swimming pool with sun deck and loungers",
    },
    {
      name: "Activity Lawns",
      category: "Outdoor Leisure",
      src: "https://images.unsplash.com/photo-1594498653385-d5172c532c00?auto=format&fit=crop&w=900&q=80",
      fallback: "/assets/landingpage/ace-ayodhya/gallery/the-wellness-court.webp",
      desc: "Expansive manicured green lawns for outdoor activities",
    },
    {
      name: "Aerial Yog",
      category: "Wellness",
      src: "https://commons.wikimedia.org/wiki/Special:FilePath/Aerial_Yoga.jpg?width=900",
      fallback: "/assets/landingpage/ace-ayodhya/gallery/the-wellness-court.webp",
      desc: "Serene studio crafted for aerial yoga and mindful balance",
    },
    {
      name: "Wellness Area",
      category: "Wellness",
      src: "/assets/landingpage/ace-ayodhya/gallery/the-wellness-court.webp",
      fallback: "/assets/landingpage/ace-ayodhya/gallery/the-wellness-court.webp",
      desc: "Open-air yoga lawn and tranquil holistic wellness court",
    },
    {
      name: "Open Cafeteria",
      category: "Dining & Leisure",
      src: "/assets/landingpage/ace-ayodhya/gallery/the-open-air-lounge.webp",
      fallback: "/assets/landingpage/ace-ayodhya/gallery/the-open-air-lounge.webp",
      desc: "Al fresco open-air cafeteria terrace with evening views",
    },
    {
      name: "Video Game Zone",
      category: "Entertainment",
      src: "https://images.unsplash.com/photo-1610366398516-46da9dec5931?auto=format&fit=crop&w=900&q=80",
      fallback: "/assets/landingpage/ace-ayodhya/gallery/the-indoor-play-lounge.webp",
      desc: "Modern console and multi-screen video gaming lounge",
    },
    {
      name: "Table Tennis",
      category: "Indoor Sports",
      src: "https://images.unsplash.com/photo-1609710228159-0fa9bd7c0827?auto=format&fit=crop&w=900&q=80",
      fallback: "/assets/landingpage/ace-ayodhya/gallery/the-indoor-play-lounge.webp",
      desc: "Dedicated indoor table tennis zone for friendly matches",
    },
    {
      name: "Multipurpose Court",
      category: "Sports & Fitness",
      src: "/assets/landingpage/ace-ayodhya/gallery/the-court-in-the-sky.webp",
      fallback: "/assets/landingpage/ace-ayodhya/gallery/the-court-in-the-sky.webp",
      desc: "Rooftop multipurpose court for basketball and team sports",
    },
    {
      name: "Pickleball Court",
      category: "Sports & Fitness",
      src: "https://commons.wikimedia.org/wiki/Special:FilePath/Outdoor_pickleball_courts.jpg?width=900",
      fallback: "/assets/landingpage/ace-ayodhya/gallery/the-court-in-the-sky.webp",
      desc: "Dedicated court built for fast-paced pickleball rallies",
    },
  ],
  [
    {
      name: "Scribbling Wall",
      category: "Kids Creative",
      src: "https://commons.wikimedia.org/wiki/Special:FilePath/Chalk_Art.JPG?width=900",
      fallback: "/assets/landingpage/ace-ayodhya/gallery/the-little-explorers-studio.webp",
      desc: "Creative chalkboard wall where little artists draw freely",
    },
    {
      name: "Zen Garden",
      category: "Wellness",
      src: "https://images.unsplash.com/photo-1672758688257-a110c93de407?auto=format&fit=crop&w=900&q=80",
      fallback: "/assets/landingpage/ace-ayodhya/highlight_1.webp",
      desc: "Tranquil landscaped Zen garden for quiet reflection",
    },
    {
      name: "Kids Pool",
      category: "Aqua Leisure",
      src: "https://images.unsplash.com/photo-1557469778-0b3269a1cc7a?auto=format&fit=crop&w=900&q=80",
      fallback: "/assets/landingpage/ace-ayodhya/gallery/the-grand-courtyard.webp",
      desc: "Shallow, safe kids splash pool for sunny afternoons",
    },
    {
      name: "Community Plaza",
      category: "Social Space",
      src: "/assets/landingpage/ace-ayodhya/gallery/the-grand-courtyard.webp",
      fallback: "/assets/landingpage/ace-ayodhya/gallery/the-grand-courtyard.webp",
      desc: "Grand landscaped central plaza for residents to connect",
    },
    {
      name: "Acupressure Pathway",
      category: "Wellness",
      src: "https://commons.wikimedia.org/wiki/Special:FilePath/Reflexology_Track.jpg?width=900",
      fallback: "/assets/landingpage/ace-ayodhya/gallery/the-wellness-court.webp",
      desc: "Natural pebble stone reflexology walk amidst garden greens",
    },
    {
      name: "AC Gym",
      category: "Fitness",
      src: "/assets/landingpage/ace-ayodhya/gallery/the-wellness-studio.webp",
      fallback: "/assets/landingpage/ace-ayodhya/gallery/the-wellness-studio.webp",
      desc: "Air-conditioned gymnasium with elite cardio and strength gear",
    },
    {
      name: "Indoor Games",
      category: "Indoor Recreation",
      src: "https://images.unsplash.com/photo-1475506631979-72412c606f4d?auto=format&fit=crop&w=900&q=80",
      fallback: "/assets/landingpage/ace-ayodhya/gallery/the-indoor-play-lounge.webp",
      desc: "Classic indoor board games, foosball, and carrom room",
    },
    {
      name: "Lounge",
      category: "Social Space",
      src: "/assets/landingpage/ace-ayodhya/gallery/the-living-lounge.webp",
      fallback: "/assets/landingpage/ace-ayodhya/gallery/the-living-lounge.webp",
      desc: "Refined resident lounge with chandelier and plush seating",
    },
    {
      name: "Seating Area",
      category: "Outdoor Leisure",
      src: "/assets/landingpage/ace-ayodhya/highlight_1.webp",
      fallback: "/assets/landingpage/ace-ayodhya/highlight_1.webp",
      desc: "Relaxed landscaped seating alcoves overlooking the courtyard",
    },
    {
      name: "Golf Simulator",
      category: "Sports & Leisure",
      src: "https://commons.wikimedia.org/wiki/Special:FilePath/Golf_simulator.jpg?width=900",
      fallback: "/assets/landingpage/ace-ayodhya/gallery/the-indoor-play-lounge.webp",
      desc: "Indoor golf simulator and putting bay for precision practice",
    },
  ],
];

// Each amenity paints the section in its own colour. `icon` is an SVG path on a 100x100 grid.
export const amenities = [
  { name: "Creche", colour: "#9c4f3c", icon: "M20 78V46L50 22l30 24v32zM40 78V60h20v18M50 38a5 5 0 1 0 .1 0" },
  { name: "Sandpit", colour: "#a8742f", icon: "M12 72h76L78 86H22zM30 72c4-16 14-24 20-24s16 8 20 24M62 52l18-30M74 18l12 8" },
  { name: "Scribbling Wall", colour: "#7a4a78", icon: "M14 18h72v60H14zM24 62c10-30 18 10 28-14s14 12 24-12M30 88h40" },
  { name: "Rock Climbing Wall", colour: "#5d534c", icon: "M18 88L34 12h38l12 76zM40 30l8-4 4 8zM58 50l10-2-3 10zM36 66l9 2-6 8z" },
  { name: "Children's Play Area", colour: "#b0522a", icon: "M18 86L34 22h18M52 22v64M34 22v26M52 32c16 6 20 40 38 48M24 62h14" },
  { name: "Zen Garden", colour: "#4f6b45", icon: "M12 76c20-14 56-14 76 0M22 88c16-9 40-9 56 0M36 58a14 9 0 1 0 28 0a14 9 0 1 0-28 0M42 40a8 7 0 1 0 16 0a8 7 0 1 0-16 0" },
  { name: "Recreational Hall", colour: "#6d3b2c", icon: "M12 84V40l38-22 38 22v44zM28 84V54h44v30M50 54v30" },
  { name: "Swimming Pool", colour: "#1f6477", icon: "M12 64q10-10 19 0t19 0t19 0t19 0M12 82q10-10 19 0t19 0t19 0t19 0M34 58V24q0-10 12-8M62 58V24q0-10 12-8M34 38h28" },
  { name: "Kids Pool", colour: "#2b7a78", icon: "M12 74q10-10 19 0t19 0t19 0t19 0M50 22a22 22 0 1 0 .1 0M50 34a10 10 0 1 0 .1 0" },
  { name: "Amphitheater", colour: "#84543a", icon: "M10 80a40 52 0 0 1 80 0M24 80a26 34 0 0 1 52 0M38 80a12 16 0 0 1 24 0M10 80h80" },
  { name: "Activity Lawns", colour: "#3f6b34", icon: "M10 82h80M20 82q2-20-8-30M20 82q0-24 12-36M50 82q-2-34-14-46M50 82q4-38 16-50M80 82q-2-22 8-34M80 82q-4-20-14-28" },
  { name: "Community Plaza", colour: "#35506e", icon: "M50 20a9 9 0 1 0 .1 0M22 38a7 7 0 1 0 .1 0M78 38a7 7 0 1 0 .1 0M32 82V62q18-22 36 0v20M8 82V64q8-14 18-4M92 82V64q-8-14-18-4" },
];

export const gallery = [
  { key: "courtyard", title: "The Grand Courtyard" },
  { key: "divine", title: "Divine Tranquility Mandir" },
  { key: "court", title: "The Court in the Sky" },
  { key: "wellnessCourt", title: "The Wellness Court" },
  { key: "wellnessStudio", title: "The Wellness Studio" },
  { key: "living", title: "The Living Lounge" },
  { key: "openAir", title: "The Open-Air Lounge" },
  { key: "lounge", title: "The Indoor Play Lounge" },
  { key: "studio", title: "The Little Explorers' Studio" },
  { key: "playGarden", title: "Children's Play Garden" },
  { key: "kitchen", title: "The Elegant Kitchen" },
];

// Distances and coordinates for the interactive connectivity map.
export const places = [
  {
    group: "Hospital",
    items: [
      {
        name: "Spandan Hospital",
        km: 2,
        time: "5 Mins",
        tag: "Multi-Specialty Care",
        image: "/assets/landingpage/ace-ayodhya/highlight_1.webp",
        x: 36,
        y: 50,
      },
    ],
  },
  {
    group: "Mall",
    items: [
      {
        name: "Phoenix Mall of the Millennium",
        km: 2,
        time: "5 Mins",
        tag: "Retail & Leisure Hub",
        image: "/assets/landingpage/ace-ayodhya/highlight_3.webp",
        x: 58,
        y: 46,
      },
    ],
  },
  {
    group: "School",
    items: [
      {
        name: "Orchid International School",
        km: 3.5,
        time: "8 Mins",
        tag: "CBSE International",
        image: "/assets/landingpage/ace-ayodhya/thought_1.webp",
        x: 33,
        y: 64,
      },
      {
        name: "Podar International School",
        km: 3.5,
        time: "9 Mins",
        tag: "Premium Education",
        image: "/assets/landingpage/ace-ayodhya/gallery_1.webp",
        x: 43,
        y: 30,
      },
    ],
  },
  {
    group: "Key Landmarks",
    items: [
      {
        name: "Mumbai-Pune Express Highway",
        km: 4,
        time: "10 Mins",
        tag: "Expressway Connectivity",
        image: "/assets/landingpage/ace-ayodhya/hero.webp",
        x: 24,
        y: 34,
      },
      {
        name: "Proposed Metro Stations",
        km: 4,
        time: "10 Mins",
        tag: "Rapid Metro Transit",
        image: "/assets/landingpage/ace-ayodhya/gallery_2.webp",
        x: 62,
        y: 30,
      },
      {
        name: "Rajiv Gandhi IT Park, Hinjawadi",
        km: 8,
        time: "18 Mins",
        tag: "Pune's Prime Tech Hub",
        image: "/assets/landingpage/ace-ayodhya/gallery_3.webp",
        x: 18,
        y: 70,
      },
      {
        name: "Balewadi High Street",
        km: 8.5,
        time: "20 Mins",
        tag: "Gourmet Dining & Retail",
        image: "/assets/landingpage/ace-ayodhya/highlight_2.webp",
        x: 74,
        y: 62,
      },
    ],
  },
];

export const quickLinks = [
  ["Our Legacy", "Awards & Achievements", "Customer Testimonials", "Project Brochures"],
  ["Project Locations", "MahaRERA", "Media Publications", "Site Updates"],
  ["Monthly Newsletter", "Careers", "Privacy Policy", "Contact Us"],
];

export const projects = [
  "Ace Ayodhya, Thergaon", "Jhamtani Abundance, Mundhwa", "Ace Villas, Koregaon Park NX",
  "Ace Atmosphere, Ravet", "Ace Aster, Ravet", "Jhamtani Bizone, Pimple Saudagar",
  "Jhamtani Bizcore, Koregaon Park NX", "Jhamtani Elevate, Mundhwa", "Jhamtani Spacebiz, Baner",
];
