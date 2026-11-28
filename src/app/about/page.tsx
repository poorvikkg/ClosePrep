import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { TeamSection } from "@/components/home/team-section";
import { TrackRecordSection } from "@/components/home/track-record-section";
import { BookingSection } from "@/components/home/booking-section";

export const metadata: Metadata = {
  title: "Instructors & Track Record · ClosePrep",
  description:
    "Meet the ClosePrep mentors: Poorvik K.G., Prajwal Gaonkar, and Rakshith D souza. Over 4,000 problems solved, 1,300+ students mentored, and real production software shipped.",
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-white">
        <TeamSection />
        <TrackRecordSection />
        <BookingSection />
      </main>
      <SiteFooter />
    </>
  );
}
