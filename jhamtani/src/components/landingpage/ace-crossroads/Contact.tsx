import { EnquiryForm } from "./enquiry";
import { Reveal, SectionHeading } from "./ui";

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-cream py-12 text-ink md:py-16">
      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8">
        <SectionHeading
          center
          eyebrow="Enquire Now"
          title="Your Next Business Move"
          accent="Starts Here."
          text="Explore premium showrooms, retail shops and office spaces at ACE Crossroads, Thergaon. Connect with our team to receive the latest pricing, floor plans, availability and project details."
        />

        <Reveal delay={140} className="mt-8">
          <div className="rounded-none border border-copper/20 bg-white px-6 py-8 shadow-[0_24px_60px_-30px_rgba(25,31,38,0.14)] sm:px-10 sm:py-10">
            <EnquiryForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
