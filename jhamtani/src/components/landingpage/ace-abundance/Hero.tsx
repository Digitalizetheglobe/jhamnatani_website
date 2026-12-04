"use client";

export default function Hero() {
  const marqueeText = "ACE ABUNDANCE ";

  const handleEnquireClick = () => {
    window.dispatchEvent(new Event("open-enquiry-modal"));
  };

  return (
    <header
      id="top"
      className="relative w-full h-[100svh] min-h-[620px] max-h-[1100px] overflow-hidden bg-[#243c68]"
    >
      {/* 
        LAYER 1 (Background): Optimized hero-bg.webp (132KB, instant decode, zero lag)
      */}
      <div className="absolute inset-0 w-full h-full z-0 select-none pointer-events-none">
        <img
          src="/assets/landingpage/ace-abundance/hero-bg.webp"
          alt="ACE Abundance Sky Background"
          fetchPriority="high"
          decoding="sync"
          className="w-full h-full object-cover object-bottom"
        />
      </div>

      {/* 
        LAYER 2 (Middle): Smooth GPU Marquee starting cleanly from the left edge of the screen
      */}
      <div className="absolute inset-x-0 top-[22%] sm:top-[26%] lg:top-[24%] z-10 overflow-hidden pointer-events-none select-none">
        <div className="animate-marquee-behind flex items-center whitespace-nowrap">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className="font-serif uppercase text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-normal tracking-[0.2em] sm:tracking-[0.25em] text-[#ecd9ae]/70 leading-none pr-16 drop-shadow-[0_2px_16px_rgba(0,0,0,0.45)]"
            >
              {marqueeText}
            </span>
          ))}
        </div>
      </div>

      {/* 
        LAYER 3 (Foreground): Optimized clean-alpha hero-building.webp (281KB) sitting statically in front of the marquee
      */}
      <div className="absolute inset-0 w-full h-full flex items-end justify-center overflow-hidden z-20 pointer-events-none">
        <img
          src="/assets/landingpage/ace-abundance/hero-building.png"
          alt="ACE Abundance Building Elevation"
          fetchPriority="high"
          decoding="sync"
          className="w-full h-full object-contain object-bottom origin-bottom scale-[1.14] sm:scale-[1.2] select-none"
        />
      </div>

      {/* Top ambient vignette for navbar logo & link clarity */}
      <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#111c30]/80 via-[#111c30]/35 to-transparent pointer-events-none z-30" />

      {/* Bottom-Left Starting Price & Project Details Glass Card */}
      <div className="absolute left-4 right-4 sm:right-auto sm:left-8 lg:left-12 bottom-5 sm:bottom-8 z-30 max-w-md">
        <div className="bg-[#111c30]/75 backdrop-blur-md border border-[#ecd9ae]/30 rounded-md px-5 py-4 sm:px-6 sm:py-5 shadow-[0_18px_50px_rgba(0,0,0,0.45)]">
          <p className="text-[0.62rem] sm:text-[0.68rem] uppercase tracking-[0.26em] text-[#ecd9ae] font-medium mb-1">
            Starting Price
          </p>
          <div className="flex items-baseline gap-1.5 font-serif text-white leading-none">
            <span className="text-2xl sm:text-3xl text-[#ecd9ae] font-light">₹</span>
            <span className="text-3xl sm:text-4xl lg:text-[2.75rem] tracking-tight font-normal">
              2.05 CR
            </span>
            <span className="text-xl sm:text-2xl text-[#ecd9ae] self-start mt-0.5">*</span>
          </div>
          <p className="mt-2 text-[0.72rem] sm:text-xs text-white/85 tracking-wide leading-relaxed">
            Ultra-Luxury 3, 4 &amp; 4.5 BHK Residences · Mundhwa, Pune
          </p>
          <button
            type="button"
            onClick={handleEnquireClick}
            className="group mt-3.5 inline-flex items-center gap-2.5 bg-white hover:bg-[#ecd9ae] text-[#111c30] px-5 py-2.5 rounded-full text-[0.65rem] sm:text-[0.7rem] uppercase tracking-[0.18em] font-semibold transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer"
          >
            <span>Enquire Now</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </button>
        </div>
      </div>

      {/* Minimalist Scroll Indicator */}
      <div className="absolute right-6 sm:right-10 bottom-6 z-30 flex flex-col items-center">
        <a
          href="#overview"
          aria-label="Scroll to explore ACE Abundance"
          className="group flex flex-col items-center gap-2 cursor-pointer transition-all duration-300 hover:opacity-100 opacity-75 focus:outline-none"
        >
          <span className="font-sans text-[0.58rem] tracking-[0.24em] uppercase text-white/90 drop-shadow">
            Scroll
          </span>
          <div className="w-[1.5px] h-9 bg-white/30 relative overflow-hidden rounded-full">
            <span className="block w-full h-2.5 bg-[#ecd9ae] rounded-full animate-scroll-bead" />
          </div>
        </a>
      </div>
    </header>
  );
}
