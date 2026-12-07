"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { BIZONE_DATA } from "@/components/landingpage/biz-one/data/bizOneData";
import { submitEnquiry } from "@/components/landingpage/biz-one/lib/submitEnquiry";
import { CloseIcon, MenuIcon } from "./Icons";

interface AboutHeroProps {
  onOpenEnquiry?: (context?: { title?: string; preference?: string; message?: string }) => void;
}

/* Put your images in /public/images and edit these paths */
const IMG = {
  hero: "/assets/landingpage/biz-one/biz-one/banner-laptop.jpg",
  about: "/assets/landingpage/biz-one/biz-one/build1.png",
};

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p: number, s: number, e: number) => clamp((p - s) / (e - s)); // 0..1 inside [s,e]
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

export default function AboutHero({ onOpenEnquiry }: AboutHeroProps) {
  const router = useRouter();
  const wrap = useRef<HTMLElement>(null);
  const [p, setP] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroForm, setHeroForm] = useState({
    name: "",
    phone: "",
    email: "",
  });
  const [heroFormError, setHeroFormError] = useState<string | null>(null);
  const [heroFormSubmitting, setHeroFormSubmitting] = useState(false);

  const handleHeroSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (heroForm.name.trim().length < 2) {
      setHeroFormError("Please enter your name.");
      return;
    }
    if (heroForm.phone.length !== 10) {
      setHeroFormError("Enter a 10-digit mobile number.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(heroForm.email.trim())) {
      setHeroFormError("Please enter a valid email ID.");
      return;
    }
    setHeroFormError(null);
    setHeroFormSubmitting(true);

    const result = await submitEnquiry({
      name: heroForm.name,
      phone: heroForm.phone,
      email: heroForm.email,
      formSource: "Hero Quick Enquiry",
      remark: "Hero Quick Enquiry - Book a Private Viewing",
    });

    setHeroFormSubmitting(false);
    if (!result.ok) {
      setHeroFormError(result.error || "Unable to submit enquiry. Please try again.");
      return;
    }

    setHeroForm({ name: "", phone: "", email: "" });
    router.push("/landingpage/biz-one/thank-you");
  };

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = wrap.current;
        if (!el) return;
        const total = el.offsetHeight - window.innerHeight;
        setP(clamp(-el.getBoundingClientRect().top / total));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  /* ---------- timeline (Hero -> White About Panel + Photos) ---------- */
  const heroFade = clamp(1 - seg(p, 0.0, 0.16));
  const whiteW = ease(seg(p, 0.06, 0.36)) * 100; // white panel opens from centre
  const aboutX = lerp(18, 0, ease(seg(p, 0.18, 0.48)));
  const photosY = lerp(100, 0, ease(seg(p, 0.38, 0.9)));
  const navDark = p > 0.28;

  return (
    <section ref={wrap} className="wrap">
      <div className="stage">
        {/* 1. hero */}
        <div
          className="hero"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${IMG.hero})`,
            filter: `brightness(${lerp(1, 0.55, seg(p, 0, 0.22))})`,
          }}
        />
        <div className="heroTitle" style={{ opacity: heroFade }}>
          <span className="heroTitleLeft">
            {/* <span className="heroBrandEyebrow">JHAMTANI</span> */}
            <span className="heroBrandName">BIZONE </span>
            <span className="heroBrandTagline">
              Where Businesses Grow Into{" "}
              <em className="heroBrandItalic">Landmarks</em>
            </span>
          </span>
          <span className="heroTitleRight">
            <span className="heroSubEyebrow">OFFICES &amp; RETAIL SPACES &middot; KOKANE CHOWK</span>
            <span className="heroSubText">
              An address that brings work, commerce and everyday convenience together.
            </span>
          </span>
        </div>

        {/* Right-Side Quick Enquiry Form (boxed region on right of tower) */}
        <div
          className="heroFormCard hidden lg:block"
          style={{
            opacity: heroFade,
            pointerEvents: p < 0.08 ? "auto" : "none",
          }}
        >
          <div className="mb-4 pb-3 border-b border-white/15">
            <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#C5A880]">
              Enquire Now
            </span>
            <p className="font-serif text-2xl font-light text-white mt-0.5 leading-tight">
              Book a Private Viewing
            </p>
          </div>

          <form onSubmit={handleHeroSubmit} noValidate className="space-y-3.5">
            {heroFormError && (
              <p className="text-[11px] text-red-300 font-medium">{heroFormError}</p>
            )}

            <input
              type="text"
              required
              value={heroForm.name}
              onChange={(e) => setHeroForm((prev) => ({ ...prev, name: e.target.value }))}
              placeholder="Name *"
              className="w-full bg-transparent border-b border-white/25 focus:border-[#C5A880] py-2 text-xs text-white placeholder-white/50 focus:outline-none transition-colors"
            />

            <input
              type="tel"
              required
              inputMode="numeric"
              maxLength={10}
              value={heroForm.phone}
              onChange={(e) => {
                const d = e.target.value.replace(/\D/g, "");
                if (d.length <= 10) setHeroForm((prev) => ({ ...prev, phone: d }));
              }}
              placeholder="Mobile Number *"
              className="w-full bg-transparent border-b border-white/25 focus:border-[#C5A880] py-2 text-xs font-mono text-white placeholder-white/50 focus:outline-none transition-colors"
            />

            <input
              type="email"
              required
              value={heroForm.email}
              onChange={(e) => setHeroForm((prev) => ({ ...prev, email: e.target.value }))}
              placeholder="Email ID *"
              className="w-full bg-transparent border-b border-white/25 focus:border-[#C5A880] py-2 text-xs text-white placeholder-white/50 focus:outline-none transition-colors"
            />

            <button
              type="submit"
              disabled={heroFormSubmitting}
              className="w-full mt-2 py-3 bg-[#A0725B] hover:bg-[#B5846C] text-white font-mono text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors disabled:opacity-60 cursor-pointer"
            >
              {heroFormSubmitting ? "Submitting..." : "Request Callback →"}
            </button>
          </form>
        </div>

        {/* 2. white panel + About H1 & SEO Paragraph (Left) + Single Compact Image (Right) */}
        <div className="white" style={{ width: `${whiteW}vw` }}>
          <div className="aboutStage max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full">
              {/* Left Side: Center-Aligned H1, SEO Paragraph & Key Specs */}
              <div
                className="lg:col-span-7 text-center"
                style={{ transform: `translateX(${aboutX}vw)` }}
              >
                <span className="block font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#A0725B] mb-2.5">
                  About &middot; Jhamtani Bizone Pune
                </span>
                <h1 className="font-serif font-light text-2xl sm:text-4xl lg:text-[42px] leading-[1.1] tracking-tight text-[#191F26]">
                  Premier Commercial Property in Pimple Saudagar 
                </h1>
                <p className="mt-4 font-sans text-xs sm:text-sm lg:text-[15px] leading-relaxed text-[#4E555E] max-w-2xl mx-auto">
                  Jhamtani Bizone Pune is a landmark commercial property in Pimpri Chinchwad
                  and a sought-after commercial property in Pimple Saudagar, crafted as a
                  holistic business ecosystem. Offering modern retail frontages and executive
                  office space in Kokane Chowk, Jhamtani Bizone places your enterprise
                  at the centre of West Pune&apos;s fastest-growing commercial hub.
                </p>
                <div className="mt-10 pt-7 border-t border-[#191F26]/12 grid grid-cols-3 divide-x divide-[#191F26]/12">
                  <div className="px-2 sm:px-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6E757E]">
                      Epicentre
                    </p>
                    <p className="font-serif text-lg sm:text-xl font-semibold text-[#191F26] mt-1">
                      0.1 km
                    </p>
                    <p className="text-[11px] text-[#575E67]">Kokane Chowk</p>
                  </div>
                  <div className="px-2 sm:px-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6E757E]">
                      Breakout
                    </p>
                    <p className="font-serif text-lg sm:text-xl font-semibold text-[#191F26] mt-1">
                      6th Floor
                    </p>
                    <p className="text-[11px] text-[#575E67]">Amenity Deck</p>
                  </div>
                  <div className="px-2 sm:px-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6E757E]">
                      Frontage
                    </p>
                    <p className="font-serif text-lg sm:text-xl font-semibold text-[#191F26] mt-1">
                      Dual-Street
                    </p>
                    <p className="text-[11px] text-[#575E67]">Double-Height Retail</p>
                  </div>
                </div>
              </div>

              {/* Right Side: Single Compact Architectural Image */}
              <div
                className="lg:col-span-5 flex justify-center lg:justify-start"
                style={{ transform: `translateY(${photosY}vh)` }}
              >
                <div className="relative w-full max-w-[300px] sm:max-w-[360px] aspect-[4/5] overflow-hidden border border-[#191F26]/15 bg-[#191F26] shadow-lg">
                  <Image
                    src={IMG.about}
                    alt="Jhamtani Bizone Pune commercial property in Pimple Saudagar"
                    fill
                    quality={92}
                    sizes="(min-width: 1024px) 360px, 80vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Header 1: Dedicated only to AboutHero section */}
        <header className={`aboutHeader ${navDark ? "dark" : ""}`}>
          <div className="aboutHeaderInner">
            <a href="#abouthero" className="aboutBrand">
              <Image
                src={BIZONE_DATA.brand.logo}
                alt="Jhamtani Bizone Logo"
                width={200}
                height={100}
                priority
                className={`h-14 sm:h-16 w-auto object-contain transition-all duration-300 ${navDark ? "brightness-0" : "brightness-0 invert"
                  }`}
              />

            </a>

            <nav
              aria-label="Page sections"
              className={`hidden xl:flex items-center gap-8 text-[12px] uppercase tracking-[0.16em] font-medium transition-colors duration-300 ${navDark ? "text-[#383F48]" : "text-white/85"
                }`}
            >
              {[
                { label: "About", href: "#overview" },
                { label: "Connectivity", href: "#connectivity" },
                { label: "Gallery", href: "#gallery" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative py-1 transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#A0725B] hover:after:w-full after:transition-all after:duration-300 ${navDark ? "hover:text-[#191F26]" : "hover:text-white"
                    }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="aboutHeaderActions">
              {/* <a href="#top" className="aboutSkipBtn">
                Explore Bizone ↓
              </a> */}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEnquiry?.({
                    title: "Book a Site visit",
                    message:
                      "I would like to discuss commercial office and retail opportunities at Jhamtani Bizone.",
                  });
                }}
                className="aboutCtaBtn hidden xl:inline-flex items-center"
              >
                Let&apos;s Discuss ↗
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileMenuOpen}
                className={`xl:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-current transition-colors cursor-pointer ${
                  navDark
                    ? "hover:bg-[#191F26] hover:text-white hover:border-[#191F26]"
                    : "hover:bg-white hover:text-[#191F26] hover:border-white"
                }`}
              >
                {mobileMenuOpen ? (
                  <CloseIcon className="w-4 h-4" />
                ) : (
                  <MenuIcon className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile / Tablet Navigation Dropdown */}
          {mobileMenuOpen && (
            <nav
              aria-label="Mobile page sections"
              className={`xl:hidden px-6 pb-6 pt-2 border-t backdrop-blur-xl ${
                navDark
                  ? "bg-white/95 border-[#191F26]/10 text-[#191F26]"
                  : "bg-[#111622]/95 border-white/10 text-white"
              }`}
            >
              <div className="flex flex-col divide-y divide-current/10">
                {[
                  { label: "About", href: "#overview" },
                  { label: "Connectivity", href: "#connectivity" },
                  { label: "Gallery", href: "#gallery" },
                  { label: "Contact", href: "#contact" },
                ].map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-3.5 text-xs uppercase tracking-[0.18em] font-medium hover:text-[#A0725B] transition-colors flex items-center justify-between"
                  >
                    <span>{link.label}</span>
                    <span className="text-[#A0725B]">→</span>
                  </a>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEnquiry?.({
                    title: "Let's Connect.",
                    message:
                      "I would like to discuss commercial office and retail opportunities at Jhamtani Bizone.",
                  });
                }}
                className={`mt-4 w-full py-3 rounded-full border text-[11.5px] font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                  navDark
                    ? "border-[#191F26] bg-[#191F26] text-white hover:bg-[#A0725B] hover:border-[#A0725B]"
                    : "border-white/70 bg-transparent text-white hover:bg-white hover:text-[#191F26]"
                }`}
              >
                Let&apos;s Discuss ↗
              </button>
            </nav>
          )}

        </header>
      </div>

      <style jsx>{`
        .wrap { position: relative; height: 300vh; background: #191F26; }
        .stage { position: sticky; top: 0; height: 100vh; overflow: hidden;
          font-family: "Helvetica Neue", Arial, sans-serif; }
        .aboutHeader { position: absolute; top: 0; left: 0; right: 0; z-index: 40;
          color: #fff; background: linear-gradient(to bottom, rgba(0, 0, 0, 0.48), transparent);
          transition: color 0.35s ease, background 0.35s ease, border-color 0.35s ease; }
        .aboutHeader.dark { color: #191F26; background: rgba(255, 255, 255, 0.86);
          backdrop-filter: blur(12px); border-bottom: 1px solid rgba(25,31,38, 0.08); }
        .aboutHeaderInner { max-width: 80rem; margin: 0 auto; padding: 1rem 1.5rem;
          display: flex; align-items: center; justify-content: space-between; gap: 1rem; }
        .aboutBrand { display: flex; align-items: center; gap: 0.75rem; text-decoration: none; color: inherit; }
        .aboutBrandDivider { width: 1px; height: 1.25rem; background: currentColor; opacity: 0.28; }
        .aboutBrandTag { font-size: 0.72rem; font-weight: 600; letter-spacing: 0.2em; text-transform: uppercase; }
        .aboutHeaderCenter { display: none; align-items: center; gap: 0.75rem; font-size: 0.7rem;
          letter-spacing: 0.16em; text-transform: uppercase; opacity: 0.65; }
        .aboutHeaderCenter .activeStep { opacity: 1; font-weight: 700; }
        .stepDot { width: 4px; height: 4px; border-radius: 9999px; background: currentColor; opacity: 0.35; }
        .aboutHeaderActions { display: flex; align-items: center; gap: 0.75rem; }
        .aboutSkipBtn { font-size: 0.72rem; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase;
          text-decoration: none; color: inherit; opacity: 0.85; transition: opacity 0.2s; }
        .aboutSkipBtn:hover { opacity: 1; }
        .aboutCtaBtn { font-size: 0.72rem; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase;
          padding: 0.55rem 1.1rem; border-radius: 9999px; border: 1px solid currentColor;
          background: transparent; color: inherit; cursor: pointer; transition: all 0.25s ease; }
        .aboutCtaBtn:hover { background: #fff; color: #191F26; border-color: #fff; }
        .aboutHeader.dark .aboutCtaBtn:hover { background: #191F26; color: #fff; border-color: #191F26; }
        .aboutProgressTrack { width: 100%; height: 2px; background: rgba(255, 255, 255, 0.15); }
        .aboutHeader.dark .aboutProgressTrack { background: rgba(25,31,38, 0.08); }
        .aboutProgressBar { height: 100%; background: #A0725B; transition: width 0.08s linear; }
        @media (min-width: 900px) {
          .aboutHeaderCenter { display: flex; }
        }
        .hero { position: absolute; inset: 0; background-size: cover; background-position: center; }
        .heroTitle { position: absolute; inset: 0; margin: 0; pointer-events: none; color: #fff;
          font-weight: 700; line-height: 1.2; letter-spacing: 0.04em;
          text-shadow: 0 6px 28px rgba(0, 0, 0, 0.45); }
        .heroTitleLeft { position: absolute; top: 32%; left: 5vw; width: 28vw;
          transform: translateY(-50%); text-align: left; display: flex; flex-direction: column;
          align-items: flex-start; gap: 0.55rem; }
        .heroBrandEyebrow { font-family: var(--font-jetbrains-mono), monospace;
          font-size: clamp(0.65rem, 0.8vw, 0.85rem); font-weight: 500; letter-spacing: 0.32em;
          text-transform: uppercase; color: #C5A880; }
        .heroBrandName { font-family: var(--font-cormorant), Georgia, serif;
          font-size: clamp(2.1rem, 4.4vw, 5.1rem); font-weight: 500; line-height: 0.92;
          letter-spacing: 0.08em; color: #ffffff; }
        .heroBrandTagline { font-family: var(--font-manrope), sans-serif;
          font-size: 28px; font-weight: 300; line-height: 1.35;
          letter-spacing: 0.02em; color: rgba(255, 255, 255, 0.92); max-width: 26ch; }
        .heroBrandItalic { font-family: var(--font-cormorant), Georgia, serif;
          font-style: italic; font-weight: 500; font-size: 1.18em; color: #C5A880; }
        .heroTitleRight { position: absolute; top: 56%; left: 5vw; width: 28vw;
          transform: translateY(-50%); text-align: left; display: flex; flex-direction: column;
          align-items: flex-start; gap: 0.65rem; }
        .heroSubEyebrow { font-family: var(--font-jetbrains-mono), monospace;
          font-size: clamp(0.65rem, 0.8vw, 0.85rem); font-weight: 500;
          letter-spacing: 0.22em; text-transform: uppercase; color: #C5A880; line-height: 1.4; }
        .heroSubText { font-family: var(--font-manrope), sans-serif;
          font-size: clamp(0.9rem, 1.2vw, 1.3rem); font-weight: 300;
          letter-spacing: 0.015em; line-height: 1.55; color: rgba(255, 255, 255, 0.88); }
        .heroFormCard { position: absolute; top: 52%; right: 4.5vw; width: min(340px, 27vw);
          transform: translateY(-50%); background: transparent; border: none; padding: 0.5rem 0;
          transition: opacity 0.2s ease; }
        @media (max-width: 767px) {
          .heroTitleLeft { top: 27%; left: 6vw; width: 68vw; gap: 0.35rem; }
          .heroBrandName { font-size: 2.4rem; }
          .heroBrandTagline { font-size: 20px; }
          .heroTitleRight { top: 72%; left: 6vw; right: auto; width: 68vw; gap: 0.45rem; }
          .heroSubEyebrow { font-size: 0.65rem; }
          .heroSubText { font-size: 0.85rem; }
        }
        .white { position: absolute; top: 0; left: 50%; height: 100%; background: #fff;
          transform: translateX(-50%); overflow: hidden; }
        .aboutStage { position: relative; height: 100%; width: 100%; padding-top: 96px;
          padding-bottom: 24px; display: flex; align-items: center; }
        .ui { position: absolute; inset: 0; pointer-events: none; color: #fff; font-weight: 700;
          font-size: 0.85vw; display: flex; justify-content: space-between; align-items: center;
          padding: 0 0.5vw; transition: color 0.3s; }
        .ui.dark { color: #000; }
      `}</style>
    </section>
  );
}
