import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ForCollegesPlanner } from "@/components/colleges/for-colleges-planner";
import { TrialSection } from "@/components/home/trial-section";
import { TeamSection } from "@/components/home/team-section";
import { BookingSection } from "@/components/home/booking-section";

export const metadata: Metadata = {
  title: "2-Day Free Trial for Colleges · ClosePrep",
  description:
    "We teach on your college campus for 2 days 100% free of charge on any topic you choose. Evaluate student reviews before deciding on full-time training.",
};

export default function ForCollegesPage() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-[#fcfcfa]">
        <ForCollegesPlanner />
        <TrialSection />
        <TeamSection />
        <BookingSection />
      </main>
      <SiteFooter />
    </>
  );
}
