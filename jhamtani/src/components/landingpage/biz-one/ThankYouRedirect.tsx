"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface ThankYouRedirectProps {
  seconds?: number;
}

export default function ThankYouRedirect({ seconds = 5 }: ThankYouRedirectProps) {
  const router = useRouter();
  const [remaining, setRemaining] = useState(seconds);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setRemaining((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);

    const timeoutId = window.setTimeout(() => {
      router.replace("/");
    }, seconds * 1000);

    return () => {
      window.clearInterval(intervalId);
      window.clearTimeout(timeoutId);
    };
  }, [router, seconds]);

  return (
    <div className="pt-2 space-y-2">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6E757E]">
        Returning to home in{" "}
        <span className="text-[#A0725B] font-semibold">{remaining}s</span>
      </p>
      <div className="h-[2px] w-48 mx-auto bg-[#191F26]/10 overflow-hidden">
        <div
          className="h-full bg-[#A0725B] transition-all duration-1000 ease-linear"
          style={{ width: `${(remaining / seconds) * 100}%` }}
        />
      </div>
    </div>
  );
}
