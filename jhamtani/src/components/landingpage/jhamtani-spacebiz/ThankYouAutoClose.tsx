"use client";

import { useEffect } from "react";

export default function ThankYouAutoClose({ seconds = 15 }: { seconds?: number }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        window.close();
      } catch {
        // window.close may be restricted by browser if not opened via script
      }
      window.location.href = "/landingpage/jhamtani-spacebiz";
    }, seconds * 1000);

    return () => clearTimeout(timer);
  }, [seconds]);

  return null;
}
