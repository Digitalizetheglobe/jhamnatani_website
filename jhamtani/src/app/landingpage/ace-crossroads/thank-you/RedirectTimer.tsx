"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function RedirectTimer({ seconds = 15 }: { seconds?: number }) {
  const router = useRouter();

  useEffect(() => {
    const id = window.setTimeout(() => {
      router.replace("/landingpage/ace-crossroads");
    }, seconds * 1000);
    return () => window.clearTimeout(id);
  }, [seconds, router]);

  return null;
}
