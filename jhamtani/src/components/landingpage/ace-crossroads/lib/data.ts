// All content below is DEMO content — replace with real project data before launch.

export const img = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

export const site = {
  name: "ACE Crossroads Thergaon",
  short: "ACE Crossroads",
  developer: "Jhamtani",
  tagline: "Where Business Finds Its Spotlight.",
  location: "Thergaon, Pune | Near Wakad",
  email: "enquiry@jhamtani.com",
  rera: "PR1261012601265",
  reraPhase1: "PR1261012600416",
  reraUrl: "https://maharera.mahaonline.gov.in/",
  address:
    "Ace Ayodhya, Near Dange Chowk, On Aundh-Ravet BRTS Road, Sr. No. 15/1/A (P), 15/1C/1 (P, CTS No, 2839 (P, Gujar Nagar, Mangal Nagar, Thergaon, Pimpri-Chinchwad, Maharashtra 411033, India",
};

export const nav = [
  { label: "About", href: "#overview" },
  { label: "Highlights", href: "#highlights" },
  { label: "Spaces", href: "#spaces" },
  { label: "Pricing", href: "#floor-plans" },
  { label: "Location", href: "#connectivity" },
  { label: "Gallery", href: "#gallery" },
];

export const heroStats = [
  { label: "Starting Price", value: "₹ 45 L*" },
  { label: "Configuration", value: "Shops · Offices" },
  { label: "Carpet Area", value: "250 to 3,200 sq.ft" },
  { label: "Possession", value: "Dec 2028" },
];

export const overviewStats = [
  {
    value: 25, decimals: 0, suffix: "+", label: "Years of Legacy",
    text: "More than two decades of crafting landmarks across Pune, delivered with the same promise of quality.",
    image: img("1545324418-cc1a3fa10c00", 1400),
  },
  {
    value: 13, decimals: 0, suffix: "K+", label: "Happy Faces",
    text: "Families and business owners who trust Jhamtani with their homes, shops and offices.",
    image: img("1556761175-b413da4baf72", 1400),
  },
  {
    value: 40, decimals: 0, suffix: "+", label: "Projects Delivered",
    text: "Residential and commercial projects completed on time, with transparent processes.",
    image: img("1460317442991-0ec209397118", 1400),
  },
  {
    value: 2.5, decimals: 1, suffix: " Acres", label: "Land Parcel",
    text: "A junction facing land parcel at Pimple Saudagar and Wakad, with frontage on two roads.",
    image: img("1449824913935-59a10b8d2000", 1400),
  },
  {
    value: 320, decimals: 0, suffix: "+", label: "Commercial Units",
    text: "Retail shops, showrooms, F&B units and office suites across a G+13 tower.",
    image: img("1497366216548-37526070297c", 1400),
  },
];

export const projects = [
  {
    name: "Ace Crossroads Retail",
    location: "Pimple Saudagar, Pune",
    price: "₹ 45 L*",
    tag: "Now Launching",
    type: "High Street Shops",
    image: img("1567449303078-57ad995bd17a", 1200),
  },
  {
    name: "Ace Crossroads Offices",
    location: "Pimple Saudagar, Pune",
    price: "₹ 68 L*",
    tag: "Featured",
    type: "Office Suites",
    image: img("1486406146926-c627a92ad1ab", 1200),
  },
  {
    name: "Jhamtani Business Bay",
    location: "Wakad, Pune",
    price: "₹ 85 L*",
    tag: "Under Construction",
    type: "IT Office Spaces",
    image: img("1577412647305-991150c7d163", 1200),
  },
  {
    name: "Jhamtani Galleria",
    location: "Pimpri, Pune",
    price: "₹ 1.1 Cr*",
    tag: "Ready Possession",
    type: "Showrooms",
    image: img("1519567241046-7f570eee3ce6", 1200),
  },
];

/**
 * Location highlights — Pune facts researched Nov 2026.
 * Photos: Wikimedia Commons, self-hosted in /public/assets/landingpage/ace-crossroads/images/pune (licences in `credit`).
 */
export type Highlight = {
  title: string;
  stat: string;
  statLabel: string;
  text: string;
  facts: string[];
  image: string;
  credit: string;
};

export const highlights: Highlight[] = [
  {
    title: "Junction Facing Address",
    stat: "1.6 km",
    statLabel: "to Shivar Chowk",
    text: "Frontage on Pimple Saudagar's high street belt, on the daily route between Wakad, Aundh and PCMC.",
    facts: ["Kunal Icon Road, Pimple Saudagar", "Dense neighbourhood with constant walk in traffic", "Two road visibility for signage"],
    image: "/assets/landingpage/ace-crossroads/images/pune/kokane-chowk.jpg",
    credit: "Kokane Chowk, Pimple Saudagar · Pimplesaudagar / Wikimedia Commons · CC BY-SA 4.0",
  },
  {
    title: "On the BRTS Corridor",
    stat: "BRTS",
    statLabel: "Rainbow network",
    text: "Pune's Rainbow BRTS runs through Pimple Saudagar, with the Nashik Phata and Wakad corridor close by.",
    facts: ["Dedicated bus lanes on the Aundh Ravet route", "Linear garden and walkable streetscape", "Easy staff and customer commute"],
    image: "/assets/landingpage/ace-crossroads/images/pune/brts-corridor.jpg",
    credit: "Linear Garden & BRTS, Pimple Saudagar · Pimplesaudagar / Wikimedia Commons · CC BY-SA 4.0",
  },
  {
    title: "Metro Connected",
    stat: "2 Lines",
    statLabel: "Purple + Line 3",
    text: "Purple Line (PCMC to Swargate) at Nashik Phata, plus the new Hinjawadi to Shivajinagar Line 3, inaugurated Nov 2026.",
    facts: ["Bhosari (Nashik Phata) station ≈ 2.6 km", "Line 3: ~23 km elevated corridor via Wakad & Balewadi", "Faster access to Shivajinagar and the city centre"],
    image: "/assets/landingpage/ace-crossroads/images/pune/metro-purple-line.jpg",
    credit: "Pune Metro Purple Line · DesiBoy101 / Wikimedia Commons · CC BY 4.0",
  },
  {
    title: "Highway at Hand",
    stat: "4.7 km",
    statLabel: "to NH 48, Wakad",
    text: "The Mumbai Bengaluru Highway at Wakad links you to the Mumbai Expressway and South Pune in minutes.",
    facts: ["Wakad Bridge interchange ≈ 4.7 km", "Old Mumbai Pune Highway at Nashik Phata ≈ 2.6 km", "Ideal for regional brands and distribution"],
    image: "/assets/landingpage/ace-crossroads/images/pune/highway-bypass.jpg",
    credit: "Mumbai Bengaluru bypass, Pune · Amityadav8 / Wikimedia Commons · Public domain",
  },
  {
    title: "IT Workforce Next Door",
    stat: "800+",
    statLabel: "companies, Hinjawadi",
    text: "Rajiv Gandhi Infotech Park hosts 800+ companies across ~2,800 acres, creating a large office and retail customer base.",
    facts: ["Hinjawadi IT Park ≈ 6.7 km", "Balewadi High Street business district ≈ 3.9 km", "Daily inflow of IT professionals through Wakad"],
    image: "/assets/landingpage/ace-crossroads/images/pune/hinjewadi-it.jpg",
    credit: "Tech Mahindra campus, Hinjewadi · HokuroN / Wikimedia Commons · CC BY-SA 4.0",
  },
  {
    title: "30 Lakh+ Catchment",
    stat: "30 L+",
    statLabel: "PCMC population",
    text: "Pimpri Chinchwad's population has crossed 30 lakh (PCMC estimate), offering a deep, growing customer catchment.",
    facts: ["2011 Census: 17.3 lakh, nearly doubled since", "Young, working, high spending households", "Strong demand for daily needs retail and services"],
    image: "/assets/landingpage/ace-crossroads/images/pune/pune-west-skyline.jpg",
    credit: "Pune West skyline · Ujjawal.Gayakwad / Wikimedia Commons · CC BY-SA 4.0",
  },
  {
    title: "Proven Retail Demand",
    stat: "Wakad",
    statLabel: "retail hotspot",
    text: "West Pune's spending power is on show at Phoenix Mall of the Millennium in Wakad, minutes from the site.",
    facts: ["Established malls and high streets nearby", "Brands actively expanding in West Pune", "Footfall from residents, IT workforce and visitors"],
    image: "/assets/landingpage/ace-crossroads/images/pune/phoenix-mall-wakad.jpg",
    credit: "Phoenix Mall of the Millennium, Wakad · DesiBoy101 / Wikimedia Commons · CC BY 4.0",
  },
  {
    title: "Healthy Rental Yields",
    stat: "7 to 9%",
    statLabel: "office yield*",
    text: "Indicative Pune yields: offices 7 to 9% and retail 5 to 7%, with long lease tenures for Grade A space.",
    facts: ["Office leases typically 3 to 5 years", "Retail adds long term capital appreciation", "*Industry estimates; not a guaranteed return"],
    image: "/assets/landingpage/ace-crossroads/images/pune/hinjewadi-office.jpg",
    credit: "Blue Ridge office building, Hinjewadi · Deepak Patil / Wikimedia Commons · CC BY-SA 3.0",
  },
];

export const amenities = [
  {
    title: "Grand Entrance Lobby",
    text: "A triple height, air conditioned lobby with concierge desk and lounge seating that makes a strong first impression on clients.",
    image: img("1497366811353-6870744d04b2"),
  },
  {
    title: "Food Court & Cafés",
    text: "A dedicated F&B level with a food court, coffee chains and terrace seating for employees and shoppers.",
    image: img("1555396273-367ea4eb4db5"),
  },
  {
    title: "Business Centre",
    text: "Bookable meeting rooms, a conference hall and co working desks for flexible use.",
    image: img("1504384308090-c894fdcc538d"),
  },
  {
    title: "Rooftop Fitness Deck",
    text: "An open air gym and yoga deck with city views, for wellness during the workday.",
    image: img("1534438327276-14e5300c3a48"),
  },
];

export const amenityChips = [
  { icon: "ShieldCheck", label: "24x7 Security" },
  { icon: "Cctv", label: "CCTV Surveillance" },
  { icon: "Zap", label: "100% Power Backup" },
  { icon: "Layers", label: "High Speed Elevators" },
  { icon: "Wifi", label: "Fibre Ready Building" },
  { icon: "Flame", label: "Fire Safety Systems" },
  { icon: "Droplets", label: "Rainwater Harvesting" },
  { icon: "Leaf", label: "Landscaped Plaza" },
  { icon: "Car", label: "EV Charging Bays" },
  { icon: "Coffee", label: "Breakout Lounges" },
];

export type FloorKind = "marble" | "wood" | "darkwood" | "carpet" | "tile" | "concrete";
export type Room = { x: number; y: number; w: number; h: number; label: string; floor: FloorKind };
/** Furniture block in plan units: x, y, w (width), d (depth), h (height), z (base), color. */
export type Furniture = { x: number; y: number; w: number; d: number; h: number; z?: number; color: string; round?: boolean };

export type FloorPlan = {
  key: string;
  label: string;
  carpet: string;
  /** Mid-point carpet area (sq ft) used to estimate each room's size. */
  carpetMid: number;
  price: string;
  specs: { k: string; v: string }[];
  rooms: Room[];
  furniture: Furniture[];
  /** Front wall (y = 280) rendered as glass shopfront. */
  glassFront?: boolean;
};

const DESK = "#efe7da";
const CHAIR = "#3a3f47";
const SHELF = "#c9b79c";
const PLANT = "#6f8f5a";
const SOFA = "#a0725b";
const WHITE = "#f4f4f2";

export const floorPlans: FloorPlan[] = [
  {
    key: "shop",
    label: "Retail Shop",
    carpet: "355 to 1,147 sq. ft.",
    carpetMid: 520,
    price: "₹1.05 Cr* onwards",
    glassFront: true,
    specs: [
      { k: "Total Retail Shops", v: "44 (22 GF + 22 UGF)" },
      { k: "Retail Height", v: "14 feet" },
      { k: "Retail Frontage", v: "15 metres (planned)" },
      { k: "Open Corridor", v: "6 metres" },
      { k: "Parking", v: "Available" },
      { k: "Expected Possession", v: "2030" },
    ],
    rooms: [
      { x: 20, y: 20, w: 360, h: 190, label: "Retail Floor", floor: "marble" },
      { x: 20, y: 210, w: 220, h: 70, label: "Display Zone", floor: "marble" },
      { x: 240, y: 210, w: 140, h: 70, label: "Store", floor: "concrete" },
    ],
    furniture: [
      { x: 30, y: 28, w: 340, d: 12, h: 30, color: SHELF },
      { x: 70, y: 90, w: 60, d: 36, h: 12, color: DESK },
      { x: 170, y: 90, w: 60, d: 36, h: 12, color: DESK },
      { x: 270, y: 90, w: 60, d: 36, h: 12, color: DESK },
      { x: 290, y: 170, w: 70, d: 22, h: 14, color: "#8a5f4a" },
      { x: 40, y: 228, w: 22, d: 22, h: 18, color: WHITE, round: true },
      { x: 90, y: 228, w: 22, d: 22, h: 18, color: WHITE, round: true },
      { x: 140, y: 228, w: 22, d: 22, h: 18, color: WHITE, round: true },
      { x: 250, y: 220, w: 120, d: 12, h: 28, color: SHELF },
      { x: 250, y: 255, w: 120, d: 12, h: 28, color: SHELF },
      { x: 30, y: 185, w: 12, d: 12, h: 18, color: PLANT, round: true },
    ],
  },
  {
    key: "showroom",
    label: "Premium Showroom",
    carpet: "355 to 1,147 sq. ft.",
    carpetMid: 950,
    price: "₹1.05 Cr* onwards",
    glassFront: true,
    specs: [
      { k: "Dedicated Showrooms", v: "7 spaces" },
      { k: "Showroom Height", v: "28 feet" },
      { k: "Showroom Frontage", v: "9 metres" },
      { k: "Open Corridor", v: "6 metres" },
      { k: "Parking", v: "Available" },
      { k: "Expected Possession", v: "2030" },
    ],
    rooms: [
      { x: 20, y: 20, w: 280, h: 260, label: "Showroom Floor", floor: "concrete" },
      { x: 300, y: 20, w: 80, h: 130, label: "Lounge", floor: "wood" },
      { x: 300, y: 150, w: 80, h: 70, label: "Office", floor: "darkwood" },
      { x: 300, y: 220, w: 80, h: 60, label: "Utility", floor: "tile" },
    ],
    furniture: [
      { x: 45, y: 45, w: 95, d: 65, h: 6, color: "#e8e2d9" },
      { x: 170, y: 45, w: 95, d: 65, h: 6, color: "#e8e2d9" },
      { x: 45, y: 165, w: 95, d: 65, h: 6, color: "#e8e2d9" },
      { x: 170, y: 165, w: 95, d: 65, h: 6, color: "#e8e2d9" },
      { x: 62, y: 60, w: 60, d: 34, h: 14, z: 6, color: "#a0725b" },
      { x: 187, y: 60, w: 60, d: 34, h: 14, z: 6, color: "#5b6b7a" },
      { x: 62, y: 180, w: 60, d: 34, h: 14, z: 6, color: "#c5a880" },
      { x: 187, y: 180, w: 60, d: 34, h: 14, z: 6, color: "#3a3f47" },
      { x: 308, y: 30, w: 64, d: 20, h: 12, color: SOFA },
      { x: 318, y: 70, w: 44, d: 26, h: 8, color: DESK },
      { x: 312, y: 165, w: 56, d: 22, h: 12, color: "#d9c6a8" },
      { x: 335, y: 192, w: 9, d: 9, h: 10, color: CHAIR, round: true },
      { x: 312, y: 232, w: 14, d: 10, h: 10, color: WHITE },
      { x: 350, y: 255, w: 14, d: 14, h: 8, color: WHITE },
    ],
  },
  {
    key: "office",
    label: "Office Space",
    carpet: "355 to 1,147 sq. ft.",
    carpetMid: 740,
    price: "₹1.05 Cr* onwards",
    specs: [
      { k: "Development Scale", v: "5 Acre Land Parcel" },
      { k: "Prominent Frontage", v: "45 metres" },
      { k: "Carpet Area Range", v: "355 to 1,147 sq. ft." },
      { k: "Parking", v: "Available" },
      { k: "Expected Possession", v: "2030" },
    ],
    rooms: [
      { x: 20, y: 20, w: 240, h: 260, label: "Open Workspace", floor: "carpet" },
      { x: 260, y: 20, w: 120, h: 110, label: "Cabin", floor: "darkwood" },
      { x: 260, y: 130, w: 120, h: 80, label: "Meeting", floor: "wood" },
      { x: 260, y: 210, w: 60, h: 70, label: "Pantry", floor: "tile" },
      { x: 320, y: 210, w: 60, h: 70, label: "Utility", floor: "tile" },
    ],
    furniture: [
      ...[0, 1, 2, 3].flatMap((r) => [
        { x: 36, y: 40 + r * 58, w: 96, d: 22, h: 12, color: DESK },
        { x: 146, y: 40 + r * 58, w: 96, d: 22, h: 12, color: DESK },
        { x: 56, y: 66 + r * 58, w: 9, d: 9, h: 10, color: CHAIR, round: true },
        { x: 100, y: 66 + r * 58, w: 9, d: 9, h: 10, color: CHAIR, round: true },
        { x: 166, y: 66 + r * 58, w: 9, d: 9, h: 10, color: CHAIR, round: true },
        { x: 210, y: 66 + r * 58, w: 9, d: 9, h: 10, color: CHAIR, round: true },
      ]),
      { x: 268, y: 26, w: 104, d: 8, h: 28, color: SHELF },
      { x: 285, y: 60, w: 70, d: 26, h: 12, color: "#d9c6a8" },
      { x: 315, y: 92, w: 10, d: 10, h: 11, color: CHAIR, round: true },
      { x: 280, y: 150, w: 80, d: 40, h: 12, color: "#d9c6a8" },
      { x: 268, y: 164, w: 9, d: 9, h: 10, color: CHAIR, round: true },
      { x: 363, y: 164, w: 9, d: 9, h: 10, color: CHAIR, round: true },
      { x: 265, y: 216, w: 50, d: 12, h: 14, color: WHITE },
      { x: 332, y: 222, w: 14, d: 10, h: 10, color: WHITE },
      { x: 356, y: 252, w: 14, d: 14, h: 8, color: WHITE },
      { x: 240, y: 262, w: 12, d: 12, h: 18, color: PLANT, round: true },
    ],
  },
];

export const pricingHighlights = [
  { label: "Property Types", value: "Retail shops, premium showrooms & office spaces" },
  { label: "Carpet Area", value: "355 to 1,147 sq. ft." },
  { label: "Parking", value: "Available" },
  { label: "Expected Possession", value: "2030" },
];

export const enquiryOptions = {
  interestedIn: ["Retail Shop", "Premium Showroom", "Office Space", "Commercial Investment"],
};

/**
 * Project location — Thergaon, Pune (Near Wakad).
 * Confirm exact Google Maps pin & verified route distances before publishing.
 */
export const geo = {
  lat: 18.6062,
  lng: 73.7705,
  label:
    "Ace Ayodhya, Near Dange Chowk, On Aundh-Ravet BRTS Road, Sr. No. 15/1/A (P), 15/1C/1 (P, CTS No, 2839 (P, Gujar Nagar, Mangal Nagar, Thergaon, Pimpri-Chinchwad, Maharashtra 411033, India",
};
export const mapsLinks = {
  open: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    "Ace Ayodhya, Near Dange Chowk, On Aundh-Ravet BRTS Road, Sr. No. 15/1/A (P), 15/1C/1 (P, CTS No, 2839 (P, Gujar Nagar, Mangal Nagar, Thergaon, Pimpri-Chinchwad, Maharashtra 411033, India",
  )}`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    "Ace Ayodhya, Near Dange Chowk, On Aundh-Ravet BRTS Road, Thergaon, Pimpri-Chinchwad, Maharashtra 411033, India",
  )}`,
  embed: `https://maps.google.com/maps?q=${encodeURIComponent(
    "Ace Ayodhya, Near Dange Chowk, On Aundh-Ravet BRTS Road, Sr. No. 15/1/A (P), 15/1C/1 (P, CTS No, 2839 (P, Gujar Nagar, Mangal Nagar, Thergaon, Pimpri-Chinchwad, Maharashtra 411033, India",
  )}&t=&z=16&ie=UTF8&iwloc=&output=embed`,
};

export type PlaceCategory = "Growth Corridor" | "Business District" | "Road Connectivity" | "Catchment";
export type Place = { name: string; category: PlaceCategory; lat: number; lng: number; time: string; desc: string };

/** Key surrounding location references in the Wakad–Thergaon growth corridor (drive times are approximate). */
export const places: Place[] = [
  {
    category: "Growth Corridor",
    name: "Wakad",
    lat: 18.5988,
    lng: 73.7622,
    time: "~3 mins",
    desc: "Thriving West Pune residential, retail and commercial growth hub adjacent to Thergaon.",
  },
  {
    category: "Growth Corridor",
    name: "Thergaon",
    lat: 18.6105,
    lng: 73.7725,
    time: "~2 mins",
    desc: "Immediate residential catchment and commercial high street neighbourhood hosting ACE Crossroads.",
  },
  {
    category: "Road Connectivity",
    name: "Dange Chowk",
    lat: 18.6075,
    lng: 73.7641,
    time: "~4 mins",
    desc: "Key arterial junction linking Thergaon, Wakad, Tathawade and Hinjewadi.",
  },
  {
    category: "Catchment",
    name: "Pimple Saudagar",
    lat: 18.5978,
    lng: 73.7975,
    time: "~7 mins",
    desc: "Established dense residential catchment with schools, healthcare and active retail demand.",
  },
  {
    category: "Business District",
    name: "Hinjewadi IT Park",
    lat: 18.5913,
    lng: 73.7389,
    time: "~10 mins",
    desc: "Major IT and corporate business district driving daily commuter and commercial activity.",
  },
  {
    category: "Catchment",
    name: "Ravet",
    lat: 18.6476,
    lng: 73.7495,
    time: "~12 mins",
    desc: "Rapidly expanding residential and educational corridor in North West Pune.",
  },
  {
    category: "Road Connectivity",
    name: "Aundh Ravet BRTS Road",
    lat: 18.6032,
    lng: 73.7812,
    time: "~3 mins",
    desc: "Major road and transit corridor connecting Aundh, Wakad, Thergaon and Ravet.",
  },
];

export const placeCategories: PlaceCategory[] = [
  "Growth Corridor",
  "Business District",
  "Road Connectivity",
  "Catchment",
];

/** Great-circle distance in km from the project. */
export function distanceKm(lat: number, lng: number) {
  const R = 6371;
  const r = (d: number) => (d * Math.PI) / 180;
  const a =
    Math.sin(r(lat - geo.lat) / 2) ** 2 + Math.cos(r(geo.lat)) * Math.cos(r(lat)) * Math.sin(r(lng - geo.lng) / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

export const gallery = [
  {
    src: "/assets/landingpage/ace-crossroads/images/Project Elevation & Exterior View.jpg.jpeg",
    cat: "Exterior",
    title: "Project Elevation & Exterior Views",
    text: "A Grade A commercial high street plaza across 5 acres at Thergaon, Pune.",
  },
  {
    src: "/assets/landingpage/ace-crossroads/images/Showroom Spaces.jpg.jpeg",
    cat: "Showrooms",
    title: "Showroom Spaces",
    text: "28 feet high dedicated showrooms with 9 metre frontage for standout brand presence.",
  },
  {
    src: "/assets/landingpage/ace-crossroads/images/Retail Shop Frontage.jpg.jpeg",
    cat: "High Street Retail",
    title: "Retail Shop Frontage",
    text: "44 retail shops across Ground & Upper Ground floors with 14 feet height and 15 metre planned frontage.",
  },
  {
    src: "/assets/landingpage/ace-crossroads/images/Open Corridor.jpg.jpeg",
    cat: "Architecture",
    title: "Open Corridor",
    text: "Generous 6 metre open corridor engineered for effortless footfall and storefront visibility.",
  },
  {
    src: "/assets/landingpage/ace-crossroads/images/Office Spaces.jpg.jpeg",
    cat: "Workplaces",
    title: "Office Spaces",
    text: "Commercial office spaces crafted for businesses, professionals and entrepreneurs.",
  },
  {
    src: "/assets/landingpage/ace-crossroads/images/Project Entrance & Approach.jpg.jpeg",
    cat: "Arrival",
    title: "Project Entrance & Approach",
    text: "Prominent 45 metre frontage creating a distinguished commercial arrival near Wakad.",
  },
];
