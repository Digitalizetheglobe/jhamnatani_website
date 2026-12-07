"use client";

import React, { useEffect } from "react";
import { BIZONE_DATA } from "@/components/landingpage/biz-one/data/bizOneData";
import { CloseIcon } from "./Icons";

interface VideoModalProps {
  open: boolean;
  onClose: () => void;
}

export default function VideoModal({ open, onClose }: VideoModalProps) {
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[130] bg-[#111622]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl rounded-2xl overflow-hidden bg-[#111622] border border-[#A0725B]/40 shadow-2xl"
      >
        <div className="px-6 py-4 bg-[#191F26] border-b border-white/10 flex items-center justify-between">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C5A880] block">
              Project Film
            </span>
            <h3 className="font-serif text-xl text-white">
              {BIZONE_DATA.brand.videoTitle}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video modal"
            className="w-9 h-9 rounded-full border border-white/20 hover:border-[#C5A880] text-white hover:text-[#C5A880] flex items-center justify-center cursor-pointer transition-colors"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>

        <div className="relative w-full aspect-video bg-black">
          <video
            src={BIZONE_DATA.brand.videoSrc}
            autoPlay
            muted
            controls
            playsInline
            className="w-full h-full object-contain"
          />
        </div>
      </div>
    </div>
  );
}
