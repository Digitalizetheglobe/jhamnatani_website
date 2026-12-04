"use client";

import { useEffect } from "react";
import { GALLERY_ITEMS } from "@/components/landingpage/ace-abundance/data/content";

interface LightboxModalProps {
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function LightboxModal({
  currentIndex,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  const isOpen = currentIndex !== null;

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        onNavigate((currentIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
      } else if (e.key === "ArrowRight") {
        onNavigate((currentIndex + 1) % GALLERY_ITEMS.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, currentIndex, onClose, onNavigate]);

  if (!isOpen || currentIndex === null) return null;

  const currentItem = GALLERY_ITEMS[currentIndex];

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    onNavigate((currentIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    onNavigate((currentIndex + 1) % GALLERY_ITEMS.length);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      className="fixed inset-0 z-[9999] bg-[#0f1218]/95 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-10 animate-fadeIn [&_button]:text-white/80 [&_button:hover]:text-[#c5a880]"
    >
      {/* Close Button */}
      <button
        onClick={onClose}
        aria-label="Close"
        className="absolute top-4 right-4 sm:top-6 sm:right-6 w-12 h-12 flex items-center justify-center text-3xl sm:text-4xl text-[#26231f] hover:text-[#a8884f] cursor-pointer focus:outline-none transition-colors"
      >
        ×
      </button>

      {/* Prev Button */}
      <button
        onClick={handlePrev}
        aria-label="Previous image"
        className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center text-3xl sm:text-4xl text-[#26231f] hover:text-[#a8884f] cursor-pointer focus:outline-none transition-colors"
      >
        ‹
      </button>

      {/* Main Image */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl aspect-[16/10] max-h-[72vh] bg-cover bg-center rounded-md shadow-2xl transition-all duration-300"
        style={{ backgroundImage: `url('${currentItem.src}')` }}
      />

      {/* Caption */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="mt-5 font-serif text-xl sm:text-2xl text-white"
      >
        {currentItem.title}
      </div>

      {/* Next Button */}
      <button
        onClick={handleNext}
        aria-label="Next image"
        className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center text-3xl sm:text-4xl text-[#26231f] hover:text-[#a8884f] cursor-pointer focus:outline-none transition-colors"
      >
        ›
      </button>
    </div>
  );
}

