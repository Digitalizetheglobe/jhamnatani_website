export interface HeroSlide {
  id: number;
  title: string;
  tag: string;
  desktop: string;
  tablet: string;
  mobile: string;
}

export interface OverviewSlide {
  id: number;
  image: string;
  alt: string;
  caption: string;
}

export interface HighlightItem {
  id: number;
  index: string;
  eyebrow: string;
  title: string;
  desc: string;
  image: string;
  alt: string;
  metrics: string[];
}

export interface GalleryItem {
  id: number;
  image: string;
  title: string;
  category: string;
  span: "featured" | "tall" | "standard";
  disclaimer?: string;
}

export interface LandmarkItem {
  name: string;
  distance: string;
  time: string;
  lat: number;
  lng: number;
  query: string;
  distanceKm: number;
}

export interface ConnectivityCategory {
  category: string;
  shortLabel: string;
  items: LandmarkItem[];
}

export interface SpaceTypology {
  id: string;
  index: string;
  name: string;
  category: "Workspaces" | "Retail";
  tagline: string;
  highlights: string[];
}

export const BIZONE_DATA = {
  meta: {
    title: "Commercial Property in Kokane Chowk | Jhamtani Bizone",
    description:
      "Looking for commercial property in Pimpri Chinchwad? Jhamtani Bizoneoffers office space & retail shops at Kokane Chowk, Pimple Saudagar. Enquire now.",
    keywords: [
      "commercial property",
      "commercial spaces",
      "retail corporate offices",
      "commercial spaces in pimple saudagar",
      "office spaces in pimpri chinchwad",
      "commercial offices",
      "commercial property in pimple saudagar",
      "jhamtani bizone",
      "jhamtani groups",
    ],
    url: "https://jhamtani.com/biz-one",
  },
  brand: {
    developer: "Jhamtani Group",
    projectName: "Jhamtani Bizone",
    tagline: "Offices & Retail Spaces",
    logo: "/assets/landingpage/biz-one/biz-one/logo.svg",
    corporateLogo: "/assets/landingpage/biz-one/logo.webp",
    gptwBadge: "/assets/landingpage/biz-one/gptw.svg",
    gptwAlt: "Great Place to Work Certified, India, September 2026 to September 2027",
    videoSrc: "https://jhamtani.com/assets/landingpage/biz-one/biz-one/COMMERCIAL-SPACES.mp4",
    videoTitle: "Jhamtani Biz One",
  },
  hero: {
    // eyebrow: "Kokane Chowk • Pimple Saudagar, Pune",
    headlineLine1: "Success is",
    headlineLine2: "the Default Setting Here.",
    description:
      "Jhamtani Bizone is not merely a commercial project but a holistic ecosystem designed for your infinite ambitions. The location of Kokane Chowk is at the heart of residential and commercial catchment and lets you be connected to everything your business needs to succeed.",
    ctas: [
      { label: "Download Brochure", action: "Download Brochure" },
      { label: "Get Cost Sheet", action: "Get Cost Sheet" },
      { label: "Schedule a Site Visit", action: "Schedule a Site Visit" },
    ],
    slides: [
      {
        id: 1,
        title: "Jhamtani Bizone - Kokane Chowk, Pimple Saudagar",
        tag: "Signature Commercial Landmark",
        desktop: "/assets/landingpage/biz-one/biz-one/banner-laptop.jpg",
        tablet: "/assets/landingpage/biz-one/biz-one/banner-tab.png",
        mobile: "/assets/landingpage/biz-one/biz-one/banner-mob.png",
      },
      {
        id: 2,
        title: "Jhamtani Bizone",
        tag: "Offices & High-Street Retail",
        desktop: "/assets/landingpage/biz-one/img-2.png",
        tablet: "/assets/landingpage/biz-one/img-2.png",
        mobile: "/assets/landingpage/biz-one/img-2.png",
      },
    ] as HeroSlide[],
  },
  overviewSlides: [
    {
      id: 1,
      image: "/assets/landingpage/biz-one/biz-one/img-1.png",
      alt: "Jhamtani Bizone - Kokane Chowk, Pimple Saudagar",
      caption: "Kokane Chowk, Pimple Saudagar",
    },
    {
      id: 2,
      image: "/assets/landingpage/biz-one/biz-one/img-2.png",
      alt: "Jhamtani Bizone - Offices & Retail Spaces",
      caption: "Offices & Retail Spaces",
    },
    {
      id: 3,
      image: "/assets/landingpage/biz-one/biz-one/img-3.png",
      alt: "Jhamtani Bizone - Modern Architecture & Ecosystem",
      caption: "Modern Architecture & Ecosystem",
    },
  ] as OverviewSlide[],
  spaceTypologies: [
    {
      id: "boutique-office",
      index: "01",
      name: "Boutique Office Suites",
      category: "Workspaces",
      tagline: "Refined, efficient commercial suites tailored for growing practices, consultancies, and agile teams.",
      highlights: ["Smart Floor Plates", "Executive Ambience", "6th-Floor Deck Access"],
    },
    {
      id: "corporate-office",
      index: "02",
      name: "Corporate Executive Offices",
      category: "Workspaces",
      tagline: "Commanding workspace environments backed by meeting & conference rooms and breakout zones.",
      highlights: ["Conference & Meeting Rooms", "Grand Italian Marble Lobby", "High-Productivity Ecosystem"],
    },
    {
      id: "high-street-retail",
      index: "03",
      name: "High-Street Retail Spaces",
      category: "Retail",
      tagline: "Positioned right at Kokane Chowk's dense residential and commercial catchment for steady footfall.",
      highlights: ["Dual-Street Exposure", "Dense Catchment", "Unmatched Brand Visibility"],
    },
    {
      id: "double-height-showrooms",
      index: "04",
      name: "Double-Height Showrooms",
      category: "Retail",
      tagline: "Flagship double-height retail frontage engineered to make your brand unmissable day and night.",
      highlights: ["Double-Height Frontage", "Prime Corner Presence", "High-Street Flagship Ready"],
    },
  ] as SpaceTypology[],
  highlightsSection: {
    heading: "Project Highlights",
    subheading: "Crafted For a Distinctive Edge.",
    // description:
    // "Strategic location complemented by smartly-designed amenities form a winning combination.",
    items: [
      {
        id: 1,
        index: "01",
        eyebrow: "Arrival Experience",
        title: "First Impressions Matter",
        desc: "The grand entrance lobby finished in Italian marble seals the deal.",
        image: "/assets/landingpage/biz-one/biz-one/img-01.png",
        alt: "First Impressions Matter - Jhamtani Bizone Grand Lobby",
        metrics: ["Italian Marble Finish", "Grand Entrance Lobby", "Executive Welcome"],
      },
      {
        id: 2,
        index: "02",
        eyebrow: "Workspace Ecosystem",
        title: "Make Room for Productivity",
        desc: "Achieve more with meeting & conference rooms, breakout spaces, open-air 6th floor deck.",
        image: "/assets/landingpage/biz-one/biz-one/img-02.png",
        alt: "Make Room for Productivity - Jhamtani Bizone Open Deck & Spaces",
        metrics: ["Meeting & Conference Rooms", "Breakout Spaces", "Open-Air 6th Floor Deck"],
      },
      {
        id: 3,
        index: "03",
        eyebrow: "Retail Advantage",
        title: "A Winning Pair",
        desc: "Dual-street exposure along with double-height retail frontage work twice as hard for you.",
        image: "/assets/landingpage/biz-one/biz-one/img-03.png",
        alt: "A Winning Pair - Jhamtani Bizone Dual-Street Exposure Retail",
        metrics: ["Dual-Street Exposure", "Double-Height Frontage", "High-Street Visibility"],
      },
    ] as HighlightItem[],
  },
  gallerySection: {
    heading: "Architectural Showcase",
    description:
      "Explore the signature architecture, high-street retail visibility, and productivity-driven workspaces at Jhamtani Bizone.",
    items: [
      {
        id: 1,
        image: "/assets/landingpage/biz-one/biz-one/banner-tab.png",
        title: "An Unmistakable Presence",
        category: "Architectural Facade",
        span: "featured",
      },
      {
        id: 2,
        image: "/assets/landingpage/biz-one/biz-one/img-02.png",
        title: "Stay in the Fast Lane",
        category: "Productivity & Deck",
        span: "tall",
        disclaimer: "Image for Representation",
      },
      {
        id: 3,
        image: "/assets/landingpage/biz-one/biz-one/img-03.png",
        title: "Ahead of the Curve",
        category: "Retail Visibility",
        span: "standard",
      },
      {
        id: 4,
        image: "/assets/landingpage/biz-one/biz-one/img-04.jpg",
        title: "Designed to Be Noticed",
        category: "Iconic Elevation",
        span: "standard",
      },
    ] as GalleryItem[],
  },
  locationSection: {
    headingLine1: "Always in the Spotlight.",
    headingLine2: "Right Where Business Happens.",
    description:
      "Bang in Kokane Chowk and in the lucrative Pimple Saudagar micro-market, Jhamtani Bizone offers excellent access to Pune International Airport, the Mumbai-Pune Expressway and NH48, major IT parks such as Hinjawadi, and important hubs including Wakad, Baner, Balewadi and Pimpri-Chinchwad.",
    coordinates: { lat: 18.5986, lng: 73.7899 },
    projectLabel: "Kokane Chowk (Bizone)",
    categories: [
      {
        category: "Within 2 km",
        shortLabel: "2 km",
        items: [
          {
            name: "Kokane Chowk",
            distance: "0.1 km",
            distanceKm: 0.1,
            time: "1 min",
            lat: 18.5986,
            lng: 73.7899,
            query: "Kokane Chowk, Pimple Saudagar, Pune",
          },
          {
            name: "Pimple Saudagar High Street",
            distance: "0.6 km",
            distanceKm: 0.6,
            time: "2 mins",
            lat: 18.5995,
            lng: 73.7865,
            query: "Pimple Saudagar, Pune",
          },
          {
            name: "Govind Garden Chowk",
            distance: "1.2 km",
            distanceKm: 1.2,
            time: "4 mins",
            lat: 18.5932,
            lng: 73.795,
            query: "Govind Garden, Pimple Saudagar, Pune",
          },
          {
            name: "Rahatani Phata",
            distance: "1.5 km",
            distanceKm: 1.5,
            time: "5 mins",
            lat: 18.6048,
            lng: 73.7938,
            query: "Rahatani Phata, Pimpri-Chinchwad, Pune",
          },
        ],
      },
      {
        category: "Within 4 km",
        shortLabel: "4 km",
        items: [
          {
            name: "Aditya Birla Hospital",
            distance: "2.6 km",
            distanceKm: 2.6,
            time: "6 mins",
            lat: 18.6138,
            lng: 73.7768,
            query: "Aditya Birla Memorial Hospital, Thergaon, Pune",
          },
          {
            name: "Dange Chowk",
            distance: "3.2 km",
            distanceKm: 3.2,
            time: "8 mins",
            lat: 18.6085,
            lng: 73.7635,
            query: "Dange Chowk, Thergaon, Pune",
          },
          {
            name: "Wakad / Mumbai-Pune Expressway",
            distance: "3.5 km",
            distanceKm: 3.5,
            time: "8 mins",
            lat: 18.5985,
            lng: 73.7675,
            query: "Wakad, Pune",
          },
          {
            name: "Phoenix Mall of the Millennium",
            distance: "3.8 km",
            distanceKm: 3.8,
            time: "9 mins",
            lat: 18.601,
            lng: 73.7565,
            query: "Phoenix Mall of the Millennium, Wakad, Pune",
          },
          {
            name: "Kasarwadi Metro Station",
            distance: "3.9 km",
            distanceKm: 3.9,
            time: "9 mins",
            lat: 18.6112,
            lng: 73.8214,
            query: "Kasarwadi Metro Station, Pune",
          },
        ],
      },
      {
        category: "Within 6 km",
        shortLabel: "6 km",
        items: [
          {
            name: "Pimpri Metro Station",
            distance: "4.2 km",
            distanceKm: 4.2,
            time: "10 mins",
            lat: 18.6275,
            lng: 73.7995,
            query: "Pimpri Metro Station, Pune",
          },
          {
            name: "Aundh",
            distance: "4.5 km",
            distanceKm: 4.5,
            time: "10 mins",
            lat: 18.558,
            lng: 73.8075,
            query: "Aundh, Pune",
          },
          {
            name: "Chinchwad Railway Station",
            distance: "4.9 km",
            distanceKm: 4.9,
            time: "11 mins",
            lat: 18.6388,
            lng: 73.792,
            query: "Chinchwad Railway Station, Pune",
          },
          {
            name: "Baner High Street",
            distance: "5.2 km",
            distanceKm: 5.2,
            time: "12 mins",
            lat: 18.559,
            lng: 73.7868,
            query: "Baner, Pune",
          },
          {
            name: "Balewadi High Street",
            distance: "5.8 km",
            distanceKm: 5.8,
            time: "14 mins",
            lat: 18.5732,
            lng: 73.774,
            query: "Balewadi High Street, Baner, Pune",
          },
        ],
      },
    ] as ConnectivityCategory[],
  },
  contactSection: {

    description:
      "Explore office and retail spaces, available configurations and pricing. Find the right fit for your business at Jhamtani BIZONE.",
    spacePreferences: [
      "Boutique Office Suites",
      "Corporate Executive Offices",
      "High-Street Retail Spaces",
      "Double-Height Showrooms",
    ],
    consentText:
      "I authorize Jhamtani and its representative to contact me with commercial property updates and notifications via Email, SMS, WhatsApp, and Call. This will override the registry on DND / NDNC.",
    successHeading: "Inquiry Submitted!",
    successMessage:
      "Thank you for your interest in Jhamtani Bizone. Our commercial real estate advisory team will get in touch with you shortly.",
    visitHeading: "Visit Jhamtani Bizone",
    siteAddress:
      "Sr.no. 6/1b, Kokane Chowk, Prassana Colony, Rahatani, Pimpri-Chinchwad, Pune – 411017",
    sitePhone: "+91 89511 75557",
    sitePhoneHref: "tel:+918951175557",
    email: "enquiry@jhamtani.com",
    emailHref: "mailto:enquiry@jhamtani.com",
    rera: {
      number: "PC1260002602029",
      url: "https://maharera.mahaonline.gov.in",
      qrImage: "/assets/landingpage/biz-one/biz-one/rera.webp",
      qrAlt: "MahaRERA Registration QR Code",
    },
  },
  navigation: {
    corporateLinks: [
      { label: "Our Story", href: "https://jhamtani.com/our-legacy" },
      { label: "Our Promises", href: "https://jhamtani.com/our-initiatives" },
      { label: "Our Projects", href: "https://jhamtani.com/projects" },
      { label: "XO Series", href: "https://jhamtani.com/xosignatureseries" },
      { label: "Our Associates", href: "https://jhamtani.com/our-associate" },
    ],
    sectionLinks: [
      { label: "Overview", href: "#overview" },
      { label: "Spaces", href: "#spaces" },
      { label: "Highlights", href: "#highlights" },
      { label: "Gallery", href: "#gallery" },
      { label: "Connectivity", href: "#connectivity" },
      { label: "Enquire", href: "#contact" },
    ],
  },
  footer: {
    quickLinks: [
      { label: "OUR LEGACY", href: "https://jhamtani.com/our-legacy" },
      { label: "AWARDS & ACHIEVEMENTS", href: "https://jhamtani.com/our-legacy#awards" },
      { label: "CUSTOMER TESTIMONIALS", href: "https://jhamtani.com/customer-testimonials" },
      { label: "PROJECT BROCHURES", href: "https://jhamtani.com/download-brochure" },
      { label: "PROJECT LOCATIONS", href: "https://jhamtani.com/project-locations" },
      { label: "MAHARERA", href: "https://jhamtani.com/maharera" },
      { label: "MEDIA PUBLICATIONS", href: "https://jhamtani.com/media-publications" },
      { label: "SITE UPDATES", href: "https://jhamtani.com/site-updates" },
      { label: "MONTHLY NEWSLETTER", href: "https://jhamtani.com/monthlynewsletters" },
      { label: "CAREERS", href: "https://jhamtani.com/careers" },
      { label: "PRIVACY POLICY", href: "https://jhamtani.com/privacypolicy" },
      { label: "CONTACT US", href: "https://jhamtani.com/contact" },
    ],
    currentProjects: [
      { label: "ACE AYODHYA - THERGAON", href: "https://jhamtani.com/ace-ayodhya" },
      { label: "JHAMTANI ABUNDANCE - MUNDHWA", href: "https://jhamtani.com/ace-abundance" },
      { label: "ACE VILLAS - KOREGAON PARK NX", href: "https://jhamtani.com/ace-villas" },
      { label: "ACE ATMOSPHERE - RAVET", href: "https://jhamtani.com/ace-atmosphere" },
      { label: "ACE ASTER - RAVET", href: "https://jhamtani.com/ace-aster" },
      {
        label: "JHAMTANI Bizone - PIMPLE SAUDAGAR",
        href: "#top",
        current: true,
      },
      { label: "JHAMTANI BIZCORE - KOREGAON PARK NX", href: "https://jhamtani.com/jhamtani-bizcore" },
      { label: "JHAMTANI ELEVATE - MUNDHWA", href: "https://jhamtani.com/jhamtani-elevate" },
      { label: "JHAMTANI SPACEBIZ - BANER", href: "https://jhamtani.com/jhamtani-spacebiz" },
    ],
    headOffice: {
      phone: "+91 7447447669",
      phoneHref: "tel:+917447447669",
      whatsappHref: "https://wa.me/917447447669",
      address:
        "Office No. 1303/1309, Nandan Probiz, Balewadi High St., Baner, Pune, Maharashtra 411045",
      mapsHref: "https://maps.app.goo.gl/nXNbJS46SHJopH2E7",
      email: "enquiry@jhamtani.com",
      emailHref: "mailto:enquiry@jhamtani.com",
    },
    socials: [
      {
        name: "Instagram",
        href: "https://www.instagram.com/jhamtani_official/?hl=en",
      },
      {
        name: "Facebook",
        href: "https://www.facebook.com/jhamtani",
      },
      {
        name: "YouTube",
        href: "https://www.youtube.com/@jhamtani809",
      },
      {
        name: "LinkedIn",
        href: "https://www.linkedin.com/company/jhamtani/",
      },
    ],
  },
};
