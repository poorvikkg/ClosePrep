import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { HeroSection } from "@/components/home/hero-section";
import { LearningPathsSection } from "@/components/home/learning-paths-section";
import { SubjectDirectorySection } from "@/components/home/subject-directory-section";
import { TeamSection } from "@/components/home/team-section";
import { TrialSection } from "@/components/home/trial-section";
import { TrackRecordSection } from "@/components/home/track-record-section";
import { BookingSection } from "@/components/home/booking-section";

export default function HomePage() {
  return (
    <>
      <SiteHeader />

      <main className="flex-1 bg-white">
        {/* Technical course-map hero */}
        <HeroSection />

        {/* Course index */}
        <LearningPathsSection />

        {/* Direct subject links */}
        <SubjectDirectorySection />

        {/* Mentors */}
        <TeamSection />

        {/* 4. Engagement Plans & FAQ: Free 2-Day Trial vs Full-Time & Accordion */}
        <TrialSection />

        {/* Student and college feedback */}
        <TrackRecordSection />

        {/* 6. Book Your 2-Day Free Campus Trial */}
        <BookingSection />
      </main>

      <SiteFooter />
    </>
  );
}
