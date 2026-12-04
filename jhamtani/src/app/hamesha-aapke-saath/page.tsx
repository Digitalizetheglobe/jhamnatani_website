import Header from "@/components/header/Header";
import Hero from "@/components/hamesha-aapke-saath/hero/hero";
import About from "@/components/permission/about/about";
import Footer from "@/components/footer/Footer";

export const metadata = {
  title: "Hamesha Aapke Saath | Jhamtani",
  description: "A promise that doesn't end at possession. Trust is built long after it.",
};

export default function HumAapkeSaathPage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
      </main>
      <Footer />
    </>
  );
}
