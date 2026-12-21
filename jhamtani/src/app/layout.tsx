
import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import FloatingWidgets from "@/components/common/FloatingWidgets";
import KenytChatbot from "@/components/common/KenytChatbot";

const forum = localFont({
  src: "./fonts/Forum-Regular.ttf",
  variable: "--font-forum",
});

const plusJakartaSans = localFont({
  src: [
    {
      path: "./fonts/PlusJakartaSans-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/PlusJakartaSans-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/PlusJakartaSans-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "./fonts/PlusJakartaSans-LightItalic.ttf",
      weight: "300",
      style: "italic",
    },
  ],
  variable: "--font-jakarta",
});

const inriaSerif = localFont({
  src: "./fonts/InriaSerif-Light.ttf",
  variable: "--font-inria-serif",
});

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://jhamtani.com/#organization",
  name: "Jhamtani",
  url: "https://jhamtani.com/",
  description:
    "Jhamtani is a real estate brand developing residential and commercial properties in Pune, Maharashtra, India.",
  telephone: "+91 7447447669",
  email: "enquiry@jhamtani.com",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Office No. 1303/1309, Nandan Probiz, Balewadi High Street, Baner",
    addressLocality: "Pune",
    addressRegion: "Maharashtra",
    postalCode: "411045",
    addressCountry: "IN",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "Sales and Customer Enquiries",
    telephone: "+91 7447447669",
    email: "enquiry@jhamtani.com",
    availableLanguage: ["English", "Hindi", "Marathi"],
  },
};

export const metadata: Metadata = {
  metadataBase: new URL("https://jhamtani.com"),
  title: "Jhamtani | The Name Is A Promise",
  description: "Pune's premier luxury real estate developer. Creating exceptional architecture, curated experiences, and uncompromising quality.",
  icons: {
    icon: "/assets/favicon.ico",
    shortcut: "/assets/favicon.ico",
    apple: "/assets/favicon.ico",
  },
  verification: {
    google: "bqMKh88AWXiIU6JxPoyHJY4ZzfKZ6C0JH4-qghZa9oE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${forum.variable} ${plusJakartaSans.variable} ${inriaSerif.variable} h-full antialiased`}
    >
      <head>
        {/* Google tag (AW-18230516715) */}
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=AW-18230516715"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
          }}
        />
        {/* Meta Pixel Code */}
        <script
          dangerouslySetInnerHTML={{
            __html: `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '977305128258339');
fbq('track', 'PageView');`,
          }}
        />
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=977305128258339&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        {/* End Meta Pixel Code */}

        <Script
          src="https://webpilot-api.ankushjain.in/sdk.js"
          data-site-id="wp_fc07f39ba0496848"
          strategy="afterInteractive"
        />

        {/* Ahrefs Web Analytics */}
        <script
          src="https://analytics.ahrefs.com/analytics.js"
          data-key="ZQB4d4S3FVnnDIpb9eIakw"
          async
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col text-white selection:bg-[#C5A880] selection:text-black font-sans"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        {/* Google Analytics & Google Ads Tags */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-93HTFX0TJ0"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-93HTFX0TJ0');
            gtag('config', 'AW-18230516715');
          `}
        </Script>
        {children}
        <FloatingWidgets />
        <KenytChatbot />
      </body>
    </html>
  );
}
