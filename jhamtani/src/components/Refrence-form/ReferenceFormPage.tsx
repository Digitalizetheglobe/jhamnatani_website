"use client";

import Footer from "@/components/footer/Footer";
import ReferenceHero from "./ReferenceHero";
import ReferenceForm from "./ReferenceForm";

export default function ReferenceFormPage() {
  return (
    <div className="min-h-screen w-full bg-[#F5EBE1] text-[#161514] flex flex-col">
      <ReferenceHero />

      <main className="flex-1">
        <ReferenceForm />
      </main>

      <Footer />
    </div>
  );
}
