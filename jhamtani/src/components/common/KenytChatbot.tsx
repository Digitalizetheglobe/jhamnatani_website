"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function KenytChatbot() {
  const pathname = usePathname();
  const isLandingPage = pathname?.startsWith("/landingpage");

  useEffect(() => {
    const toggleKenytVisibility = (hide: boolean) => {
      const nodes = document.querySelectorAll<HTMLElement>(
        '[id*="kenyt"], [class*="kenyt"], iframe[src*="kenyt"]'
      );
      nodes.forEach((el) => {
        el.style.display = hide ? "none" : "";
      });
    };

    if (isLandingPage) {
      toggleKenytVisibility(true);
      return;
    }

    toggleKenytVisibility(false);

    if (!document.querySelector('script[data-bot="25894481"]')) {
      const script = document.createElement("script");
      script.src = "https://www.kenyt.ai/botapp/ChatbotUI/dist/js/bot-loader.js";
      script.type = "text/javascript";
      script.defer = true;
      script.setAttribute("data-bot", "25894481");
      document.head.appendChild(script);
    }
  }, [isLandingPage]);

  return null;
}
