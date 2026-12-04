"use client";

import { useEffect } from "react";

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const YT_ID = "pklYwLDPjOc";

export default function VideoModal({ isOpen, onClose }: VideoModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      className="fixed inset-0 z-[9999] bg-[#191612]/95 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8 animate-fadeIn"
    >
      <button
        onClick={onClose}
        aria-label="Close video"
        className="absolute top-4 right-4 sm:top-6 sm:right-6 w-12 h-12 flex items-center justify-center text-3xl sm:text-4xl text-white hover:text-[#a8884f] cursor-pointer focus:outline-none transition-colors z-20"
      >
        ×
      </button>

      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl aspect-video bg-black shadow-2xl overflow-hidden rounded-md relative"
      >
        <iframe
          src={`https://www.youtube.com/embed/${YT_ID}?autoplay=1&rel=0`}
          title="ACE Abundance Walkthrough"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="w-full h-full border-0"
        />
      </div>

      <p className="mt-4 text-center text-xs sm:text-sm text-[#fbf8f2]/70">
        ACE ABUNDANCE Walkthrough · Press Esc to close
      </p>
    </div>
  );
}
