import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { BookingSection } from "@/components/home/booking-section";
import { TrialSection } from "@/components/home/trial-section";

export const metadata: Metadata = {
  title: "Book 2-Day Free Campus Trial · ClosePrep",
  description:
    "Request a 2-day free technical training trial workshop for your engineering college campus. Zero budget required.",
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-white">
        <BookingSection />
        <TrialSection />
      </main>
      <SiteFooter />
    </>
  );
}
