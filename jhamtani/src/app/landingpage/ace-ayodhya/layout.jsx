import "./ace-ayodhya.css";

export const metadata = {
  title:
    "2 & 3 BHK luxury residences by Jhamtani Builders | Ace Ayodhya Thergaon",
  description:
    "Explore Ace Ayodhya by Jhamtani Builders. Thoughtfully planned 2 & 3 BHK luxury residences in Thergaon, Pune starting at ₹1.14 Cr*. Book a visit now!",
  keywords: [
    "Ace Ayodhya Thergaon",
    "luxury residences",
    "2 bhk residences",
    "3 bhk residences",
    "residences in pcmc",
    "residential flats near dange chowk",
    "residential projects in thergaon",
    "luxury apartments near dange chowk",
    "Ace Ayodhya thergaon pune",
    "Ace Ayodhya",
    "Jhamtani builders",
    "jhamtani group thergaon",
  ],
  openGraph: {
    title:
      "2 & 3 BHK luxury residences by Jhamtani Builders | Ace Ayodhya Thergaon",
    description:
      "Explore Ace Ayodhya by Jhamtani Builders. Thoughtfully planned 2 & 3 BHK luxury residences in Thergaon, Pune starting at ₹1.14 Cr*. Book a visit now!",
    type: "website",
  },
  icons: {
    icon: [{ url: "/assets/landingpage/ace-ayodhya/logo_1.webp", type: "image/webp" }],
    shortcut: ["/assets/landingpage/ace-ayodhya/logo_1.webp"],
    apple: ["/assets/landingpage/ace-ayodhya/logo_1.webp"],
  },
};

export default function AceAyodhyaLandingLayout({ children }) {
  return (
    <div className="ace-ayodhya-lp min-h-screen">
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link
        href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600&family=Marcellus&display=swap"
        rel="stylesheet"
      />
      {children}
    </div>
  );
}
