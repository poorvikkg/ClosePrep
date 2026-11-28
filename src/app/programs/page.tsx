import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { TopicsSection } from "@/components/home/topics-section";
import { TrialSection } from "@/components/home/trial-section";
import { BookingSection } from "@/components/home/booking-section";

export const metadata: Metadata = {
  title: "What We Teach · ClosePrep",
  description:
    "Explore the 4 core domains taught by our mentors: Data Structures & Algorithms, High-Scale System Design, Full-Stack Engineering, and Applied AI.",
};

export default function ProgramsPage() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-white">
        <TopicsSection />
        <TrialSection />
        <BookingSection />
      </main>
      <SiteFooter />
    </>
  );
}
