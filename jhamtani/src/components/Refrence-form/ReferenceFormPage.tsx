"use client";

import Image from "next/image";
import Link from "next/link";
import ReferenceHero from "./ReferenceHero";
import ReferenceForm from "./ReferenceForm";

export default function ReferenceFormPage() {
  const year = new Date().getFullYear();

  return (
    <div className="min-h-screen w-full bg-white text-[#14171C] flex flex-col">
      <ReferenceHero />

      <main className="flex-1">
        <ReferenceForm />

        {/* Full-Width Mid-Page Image CTA Banner */}
        <section className="w-full bg-white pb-14 sm:pb-20">
          <div className="max-w-6xl mx-auto w-full px-6 sm:px-10">
            <div className="relative w-full h-[280px] sm:h-[360px] lg:h-[420px] overflow-hidden bg-zinc-900 flex items-center justify-center text-center px-6">
              <Image
                src="/assets/ace-ayodhya/hero.webp"
                alt="Experience Jhamtani Developments"
                fill
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-black/45" />

              <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
                <span className="font-sans text-[11px] sm:text-xs font-medium tracking-[0.2em] uppercase text-white/90">
                  Customer Referral Programme
                </span>
                <h2 className="mt-3 font-serif text-[32px] sm:text-[44px] lg:text-[52px] leading-[1.12] font-normal text-white drop-shadow-sm">
                  Let&apos;s begin the Jhamtani experience
                </h2>
                <Link
                  href="/projects"
                  className="mt-6 inline-flex items-center justify-center bg-white hover:bg-[#F4EFE7] text-[#14171C] font-sans text-xs font-medium px-7 py-2.5 rounded-full transition-colors shadow-sm"
                >
                  Explore Projects
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Dark Minimalist Footer */}
      <footer className="w-full bg-[#141414] text-white pt-14 sm:pt-16 pb-8">
        <div className="max-w-6xl mx-auto w-full px-6 sm:px-10">
          {/* Top Row: Address + Logo */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <p className="font-sans text-xs sm:text-[13px] leading-relaxed text-zinc-300 max-w-xs">
              Office No. 1303/1309, Nandan Probiz,
              <br />
              Balewadi High St., Baner, Pune 411045
            </p>

            <Link href="/" className="shrink-0">
              <Image
                src="/assets/logo.webp"
                alt="Jhamtani Logo"
                width={140}
                height={64}
                className="h-11 sm:h-12 w-auto object-contain brightness-0 invert"
              />
            </Link>
          </div>

          {/* Middle Row: Contact + Hours + Social */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-12 gap-8 items-start">
            <div className="sm:col-span-6 space-y-6">
              <div>
                <p className="font-sans text-[11px] text-zinc-400">Email</p>
                <a
                  href="mailto:enquiry@jhamtani.com"
                  className="mt-1 inline-block font-sans text-sm text-white hover:text-[#C5A880] transition-colors"
                >
                  enquiry@jhamtani.com
                </a>
              </div>

              <div>
                <p className="font-sans text-[11px] text-zinc-400">Phone</p>
                <a
                  href="tel:+917447447669"
                  className="mt-1 inline-block font-sans text-sm text-white hover:text-[#C5A880] transition-colors"
                >
                  +91 7447447669
                </a>
              </div>
            </div>

            <div className="sm:col-span-3 space-y-1.5">
              <p className="font-sans text-[11px] text-zinc-400">Hours</p>
              <p className="font-sans text-xs sm:text-[13px] text-zinc-200">
                Monday – Sunday
              </p>
              <p className="font-sans text-xs sm:text-[13px] text-zinc-200">
                10am – 7pm
              </p>
            </div>

            <div className="sm:col-span-3 space-y-1.5">
              <p className="font-sans text-[11px] text-zinc-400">Follow</p>
              <div className="flex flex-col space-y-1 font-sans text-xs sm:text-[13px] text-zinc-200">
                <a
                  href="https://www.instagram.com/jhamtani_official/?hl=en"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C5A880] transition-colors w-fit"
                >
                  Instagram
                </a>
                <a
                  href="https://www.facebook.com/jhamtaniofficial"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C5A880] transition-colors w-fit"
                >
                  Facebook
                </a>
                <a
                  href="https://www.linkedin.com/company/jhamtani/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C5A880] transition-colors w-fit"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Legal Row */}
          <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 font-sans text-[11px] text-zinc-400">
            <Link
              href="/maharera"
              className="hover:text-white transition-colors"
            >
              MahaRERA
            </Link>
            <p>Copyright &copy; {year} Jhamtani Group. All rights reserved.</p>
            <Link
              href="/privacypolicy"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
