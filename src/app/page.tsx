import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { HeroSection } from "@/components/home/hero-section";
import { TopicsSection } from "@/components/home/topics-section";
import { TeamSection } from "@/components/home/team-section";
import { TrialSection } from "@/components/home/trial-section";
import { TrackRecordSection } from "@/components/home/track-record-section";
import { BookingSection } from "@/components/home/booking-section";

export default function HomePage() {
  return (
    <>
      <SiteHeader />

      <main className="flex-1 bg-white">
        {/* 1. Hero: Editorial headline, floating papers, 2-day trial offer */}
        <HeroSection />

        {/* 2. Pick Your Path: 4 Physical Folder Tabs for the curriculum domains */}
        <TopicsSection />

        {/* 3. The 3 Mentors: Poorvik, Prajwal, and Rakshith (Credentials, Portfolio, Work) */}
        <TeamSection />

        {/* 4. Engagement Plans & FAQ: Free 2-Day Trial vs Full-Time & Accordion */}
        <TrialSection />

        {/* 5. Reviews: Fanout-style feedback cards from students & placement heads */}
        <TrackRecordSection />

        {/* 6. Book Your 2-Day Free Campus Trial */}
        <BookingSection />
      </main>

      <SiteFooter />
    </>
  );
}
