"use client";

import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { sanitizeMobileInput, submitEnquiry, validateEnquiryForm } from "@/components/landingpage/ace-abundance/lib/submitEnquiry";

interface ResidencesProps {
  onSelectConfig?: (config: string) => void;
}

interface ResidenceCard {
  id: string;
  type: string;
  badge?: string;
  sqft?: string;
  features: string[];
}

const RESIDENCE_CARDS: ResidenceCard[] = [
  {
    id: "3bhk",
    type: "3 BHK",
    badge: "ELEGANT LIVING",
    sqft: "1585 SQ.FT.",
    features: ["Spacious Living", "Modern Kitchen", "Balcony View"],
  },
  {
    id: "4bhk",
    type: "4 BHK",
    badge: "MOST POPULAR",
    sqft: "1808 SQ.FT.",
    features: ["Presidential Suite", "Walk-in Closet", "Premium Finish"],
  },
  {
    id: "4.5bhk",
    type: "4.5 BHK",
    badge: "SIGNATURE RESIDENCE",
    sqft: "1929 SQ.FT.",
    features: ["Double Height Living", "Private Terrace Deck", "Master Presidential Suite"],
  },
];

// Interactive 3D Card with Dedicated Entrance Animation Wrapper
function CardItem({
  res,
  index,
  isVisible,
  onEnquire,
}: {
  res: ResidenceCard;
  index: number;
  isVisible: boolean;
  onEnquire: (type: string) => void;
}) {
  const [tilt, setTilt] = useState({ x: 0, y: 0, glareX: 50, glareY: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    setTilt({
      x: (y - 0.5) * -10, // rotateX in degrees
      y: (x - 0.5) * 10,  // rotateY in degrees
      glareX: x * 100,
      glareY: y * 100,
    });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0, glareX: 50, glareY: 50 });
    setIsHovered(false);
  };

  return (
    // Outer Wrapper: Pure "Coming Animation" with Staggered Scroll Reveal
    <div
      className={`h-full transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isVisible
          ? "opacity-100 translate-y-0 scale-100"
          : "opacity-0 translate-y-24 scale-[0.94] pointer-events-none"
      }`}
      style={{
        transitionDelay: `${index * 180 + 120}ms`,
      }}
    >
      {/* Inner Card: 3D Hover Tilt & Specular Shine */}
      <div
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: isHovered
            ? `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateY(-10px)`
            : "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)",
          transition: isHovered
            ? "transform 0.18s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.4s ease, border-color 0.4s ease"
            : "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.5s ease, border-color 0.4s ease",
          willChange: "transform",
        }}
        className="group relative h-full bg-white rounded-md border border-[#e2d9c8] hover:border-[#c5a880] p-7 sm:p-9 lg:p-10 flex flex-col justify-between shadow-[0_6px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_24px_60px_rgba(168,136,79,0.16)] overflow-hidden"
      >
        {/* Interactive Ambient Radial Glare following cursor */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300 rounded-[inherit]"
          style={{
            background: isHovered
              ? `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(197, 168, 128, 0.15), transparent 65%)`
              : "none",
            opacity: isHovered ? 1 : 0,
          }}
        />

        {/* Card Top Content */}
        <div className="relative z-10">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <h3 className="font-serif text-2xl sm:text-3xl xl:text-[2.15rem] text-[#1e1b18] font-normal leading-tight whitespace-nowrap group-hover:text-[#a8884f] transition-colors duration-300">
              {res.type}
            </h3>
            {res.badge && (
              <span className="text-[0.6rem] sm:text-[0.64rem] tracking-[0.14em] uppercase font-semibold py-1 px-2.5 rounded-full bg-[#fbf6ed] text-[#a8884f] border border-[#e6dbc8] shadow-xs whitespace-nowrap shrink-0">
                {res.badge}
              </span>
            )}
          </div>

          {res.sqft ? (
            <p className="text-[#8e8577] text-xs sm:text-sm tracking-wider uppercase font-medium mb-5">
              — {res.sqft}
            </p>
          ) : (
            <div className="h-4 sm:h-5 mb-5" />
          )}

          {/* Floor Plan Image - Blurred Teaser with Animated Lock & Overlay */}
          <div
            onClick={() => onEnquire(res.type)}
            className="relative w-full h-[200px] sm:h-[225px] rounded-md overflow-hidden bg-[#f3ede1] border border-[#e8dfcf] group-hover:border-[#c5a880]/60 cursor-pointer mb-7 transition-all duration-500 shadow-inner group/img"
            title="Click to view and unlock full floor plan"
          >
            <img
              src="/assets/landingpage/ace-abundance/floor-plan.jpg"
              alt={`${res.type} Floor Plan`}
              className="w-full h-full object-cover filter blur-[7px] scale-105 transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/img:scale-[1.12] group-hover/img:blur-[4px]"
            />

            {/* Dark Teaser Overlay */}
            <div className="absolute inset-0 bg-black/45 group-hover/img:bg-black/55 transition-colors duration-300 flex flex-col items-center justify-center p-4 text-center backdrop-blur-[1px]">
              {/* Animated Lock Icon with Pulsing Halo */}
              <div className="relative mb-2.5">
                <span className="absolute inset-0 rounded-full bg-[#c5a880]/40 animate-ping opacity-75" />
                <div className="relative w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/40 text-white flex items-center justify-center group-hover/img:scale-110 group-hover/img:bg-[#c5a880] group-hover/img:border-[#c5a880] transition-all duration-300 shadow-lg">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.8}
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                </div>
              </div>

              <span className="text-white font-medium text-xs sm:text-sm tracking-wider uppercase drop-shadow-md">
Download              </span>
              <span className="text-white/80 text-[0.72rem] tracking-wide mt-1 underline decoration-white/40 underline-offset-4 group-hover/img:text-white transition-colors">
                Click to Unlock Plan
              </span>
            </div>
          </div>

          {/* Features Bullet Points with Interactive Hover Shift */}
          <ul className="space-y-3.5 mb-8">
            {res.features.map((feature) => (
              <li
                key={feature}
                className="flex items-center text-sm sm:text-[0.94rem] text-[#4a453e] transition-transform duration-300 hover:translate-x-1"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#8e8577] mr-3.5 flex-shrink-0 group-hover:bg-[#a8884f] transition-colors" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Card Bottom: Enquire Now Button (Price Removed) */}
        <div className="relative z-10 pt-6 border-t border-[#f0e8dc] mt-auto">
          <button
            type="button"
            onClick={() => onEnquire(res.type)}
            className="btn-shimmer group/btn w-full py-4 px-6 rounded-full bg-black hover:bg-[#1a1714] text-white text-xs sm:text-sm tracking-[0.22em] uppercase font-medium transition-all duration-300 shadow-md hover:shadow-xl active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2"
          >
            <span>ENQUIRE NOW</span>
            <svg
              className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Residences({ onSelectConfig }: ResidencesProps) {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Scroll reveal visibility
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    config: "3 BHK",
    consent: false,
  });

  // Client-side mount flag for createPortal
  useEffect(() => {
    setMounted(true);
  }, []);

  // IntersectionObserver to trigger smooth section entrance
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (modalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [modalOpen]);

  // Handle ESC key to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setModalOpen(false);
      }
    };
    if (modalOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalOpen]);

  const openModal = (configType: string) => {
    setFormData((prev) => ({ ...prev, config: configType, consent: false }));
    setSubmitted(false);
    setErrors({});
    setModalOpen(true);
    if (onSelectConfig) {
      onSelectConfig(configType);
    }
  };

  const closeModal = () => {
    setModalOpen(false);
    setSubmitted(false);
    setErrors({});
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    const nextValue =
      type === "checkbox"
        ? checked
        : name === "mobile"
        ? sanitizeMobileInput(value)
        : value;

    setFormData((prev) => ({
      ...prev,
      [name]: nextValue,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const { errors: newErrors, cleanMobile } = validateEnquiryForm(formData);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    await submitEnquiry({
      name: formData.name,
      mobile: cleanMobile,
      email: formData.email,
      config: formData.config,
      source: `Residences Floor Plan (${formData.config})`,
    });
    setSubmitting(false);
    setModalOpen(false);
    document.body.style.overflow = "";

    try {
      sessionStorage.setItem(
        "aceAbundanceEnquiry",
        JSON.stringify({ name: formData.name.trim(), config: formData.config })
      );
    } catch {}
    router.push("/landingpage/ace-abundance/thank-you");
  };

  return (
    <section
      id="residences"
      ref={sectionRef}
      className="relative z-[30] py-12 sm:py-16 lg:py-20 bg-[#fbf8f2] shadow-[0_-35px_80px_rgba(0,0,0,0.5)] overflow-hidden"
    >
      {/* Luxury Animation Styles */}
      <style>{`
        @keyframes modalScaleIn {
          0% {
            opacity: 0;
            transform: scale(0.92) translateY(24px);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        @keyframes backdropFadeIn {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
        @keyframes shimmerSweep {
          0% { transform: translateX(-150%); }
          100% { transform: translateX(250%); }
        }
        @keyframes residencesMarqueeScroll {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        .animate-residences-marquee {
          display: flex;
          width: max-content;
          animation: residencesMarqueeScroll 45s linear infinite;
          will-change: transform;
        }
        .animate-modal-scale {
          animation: modalScaleIn 0.38s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-backdrop-fade {
          animation: backdropFadeIn 0.28s ease-out forwards;
        }
        .btn-shimmer {
          position: relative;
          overflow: hidden;
        }
        .btn-shimmer::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 50%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.22), transparent);
          transform: translateX(-150%);
          pointer-events: none;
        }
        .btn-shimmer:hover::after {
          animation: shimmerSweep 1.1s ease-in-out infinite;
        }
      `}</style>

      {/* 
        LAYER: Background Continuous Marquee Typography (ACE ABUNDANCE)
        Infinitely scrolls behind the cards just like the Hero Section!
      */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 z-0 overflow-hidden pointer-events-none select-none">
        <div className="animate-residences-marquee flex items-center whitespace-nowrap">
          {["ACE ABUNDANCE", "ACE ABUNDANCE", "ACE ABUNDANCE", "ACE ABUNDANCE"].map((text, i) => (
            <span
              key={i}
              className="font-serif uppercase text-[120px] sm:text-[180px] md:text-[220px] lg:text-[270px] font-normal tracking-[0.2em] sm:tracking-[0.25em] text-[#26231f]/[0.038] leading-none px-12 select-none whitespace-nowrap"
            >
              {text}
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Header with Coming Animation */}
        <div
          className={`text-center max-w-2xl mx-auto mb-8 sm:mb-10 lg:mb-12 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
        

          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#1e1b18] font-normal tracking-tight">
            Unit Layouts
          </h2>
        </div>

        {/* 3 Configurations Cards Grid with Beautiful Coming Animations: 3, 4 & 4.5 BHK */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-9 items-stretch max-w-6xl mx-auto">
          {RESIDENCE_CARDS.map((res, idx) => (
            <CardItem
              key={res.id}
              res={res}
              index={idx}
              isVisible={isVisible}
              onEnquire={openModal}
            />
          ))}
        </div>
      </div>

      {/* 
        ENQUIRY MODAL (Rendered at document.body via Portal)
        Escapes section z-index to appear completely over Navbar and entire screen
      */}
      {mounted &&
        modalOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-backdrop-fade overflow-y-auto"
            onClick={closeModal}
            style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0 }}
          >
            <div
              className="animate-modal-scale relative w-full max-w-2xl bg-gradient-to-b from-[#181d27] via-[#12161f] to-[#0c0f16] text-white rounded-md border border-white/20 p-6 sm:p-10 shadow-[0_30px_90px_rgba(0,0,0,0.85),0_0_50px_rgba(197,168,128,0.15)] my-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={closeModal}
                className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white/80 hover:text-white flex items-center justify-center transition-all cursor-pointer hover:rotate-90 duration-300"
                aria-label="Close modal"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Form Title */}
              <div className="mb-7 pr-10">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c5a880] mb-1.5">
                  EXCLUSIVE ENQUIRY
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl text-white font-normal">
                  Request Floor Plan & Details
                </h3>
              </div>

              {submitted ? (
                <div className="py-10 text-center animate-modal-scale">
                  <div className="w-16 h-16 rounded-full bg-[#c5a880]/20 border-2 border-[#c5a880] text-[#c5a880] flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h4 className="font-serif text-2xl sm:text-3xl text-white mb-2">
                    Enquiry Received
                  </h4>
                  <p className="text-white/80 max-w-md mx-auto text-sm sm:text-base leading-relaxed mb-6">
                    Thank you, <strong>{formData.name}</strong>. Our luxury property advisor will contact you with the complete floor plans and layout specifications for <strong>{formData.config}</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-10 py-3.5 rounded-full bg-[#c5a880] hover:bg-[#d6ba94] text-[#12161f] text-xs font-semibold tracking-[0.2em] uppercase transition-all shadow-lg hover:shadow-[#c5a880]/30 cursor-pointer"
                  >
                    DONE
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Row 1: NAME & MOBILE NUMBER */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs uppercase tracking-[0.16em] text-[#c5a880] mb-2 font-semibold">
                        NAME
                      </label>
                      <input
                        type="text"
                        name="name"
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full bg-[#1b202c] border border-white/20 hover:border-white/35 focus:border-[#c5a880] focus:ring-2 focus:ring-[#c5a880]/25 rounded-md px-4 py-3.5 text-white placeholder-white/40 text-sm sm:text-base transition-all outline-none"
                      />
                      {errors.name && (
                        <p className="text-red-400 text-xs mt-1.5">{errors.name}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-[0.16em] text-[#c5a880] mb-2 font-semibold">
                        MOBILE NUMBER
                      </label>
                      <input
                        type="tel"
                        name="mobile"
                        inputMode="numeric"
                        maxLength={10}
                        pattern="[0-9]{10}"
                        placeholder="10-Digit Mobile Number"
                        value={formData.mobile}
                        onChange={handleChange}
                        className="w-full bg-[#1b202c] border border-white/20 hover:border-white/35 focus:border-[#c5a880] focus:ring-2 focus:ring-[#c5a880]/25 rounded-md px-4 py-3.5 text-white placeholder-white/40 text-sm sm:text-base transition-all outline-none"
                      />
                      {errors.mobile && (
                        <p className="text-red-400 text-xs mt-1.5">{errors.mobile}</p>
                      )}
                    </div>
                  </div>

                  {/* Row 2: EMAIL & PREFERRED CONFIGURATION */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs uppercase tracking-[0.16em] text-[#c5a880] mb-2 font-semibold">
                        EMAIL
                      </label>
                      <input
                        type="email"
                        name="email"
                        placeholder="Your Email Address"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full bg-[#1b202c] border border-white/20 hover:border-white/35 focus:border-[#c5a880] focus:ring-2 focus:ring-[#c5a880]/25 rounded-md px-4 py-3.5 text-white placeholder-white/40 text-sm sm:text-base transition-all outline-none"
                      />
                      {errors.email && (
                        <p className="text-red-400 text-xs mt-1.5">{errors.email}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-[0.16em] text-[#c5a880] mb-2 font-semibold">
                        PREFERRED CONFIGURATION
                      </label>
                      <div className="relative">
                        <select
                          name="config"
                          value={formData.config}
                          onChange={handleChange}
                          className="w-full bg-[#1b202c] border border-white/20 hover:border-white/35 focus:border-[#c5a880] focus:ring-2 focus:ring-[#c5a880]/25 rounded-md px-4 py-3.5 text-white text-sm sm:text-base transition-all outline-none appearance-none cursor-pointer"
                        >
                          <option value="3 BHK">3 BHK</option>
                          <option value="4 BHK">4 BHK</option>
                          <option value="4.5 BHK">4.5 BHK</option>
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#c5a880]">
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </div>
                      {errors.config && (
                        <p className="text-red-400 text-xs mt-1.5">{errors.config}</p>
                      )}
                    </div>
                  </div>

                  {/* Row 3: Consent Checkbox */}
                  <div className="pt-1">
                    <label className="flex items-start gap-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        name="consent"
                        checked={formData.consent}
                        onChange={handleChange}
                        className="mt-1 w-4 h-4 rounded border-white/30 bg-[#1b202c] text-[#c5a880] focus:ring-0 cursor-pointer accent-[#c5a880]"
                      />
                      <span className="text-[0.78rem] text-white/70 group-hover:text-white/90 leading-relaxed select-none transition-colors">
                        I authorize Jhamtani and its representative to contact me with updates and notifications via Email, SMS, WhatsApp, and Call. This will override the registry on DND / NDNC.
                      </span>
                    </label>
                    {errors.consent && (
                      <p className="text-red-400 text-xs mt-1.5">{errors.consent}</p>
                    )}
                  </div>

                  {/* Row 5: SUBMIT Button (Pill with Glowing Border & Shimmer) */}
                  <div className="pt-4 flex justify-center">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-shimmer px-16 py-4 rounded-full bg-gradient-to-r from-[#1c2230] via-[#242c3d] to-[#1c2230] border-2 border-[#c5a880] hover:border-white text-[#f6f2e8] hover:text-white text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase transition-all duration-300 shadow-[0_0_25px_rgba(197,168,128,0.25)] hover:shadow-[0_0_35px_rgba(197,168,128,0.55)] active:scale-[0.98] cursor-pointer disabled:opacity-60"
                    >
                      {submitting ? "SUBMITTING..." : "SUBMIT"}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
