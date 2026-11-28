import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { HeroSection } from "@/components/home/hero-section";
import { SectionNav } from "@/components/home/section-nav";
import { InteractiveTrackExplorer } from "@/components/home/interactive-track-explorer";
import { RecruiterShowcaseSection } from "@/components/home/recruiter-showcase-section";
import { ExecutivePillarsHub } from "@/components/home/executive-pillars-hub";
import { YearPackagesSection } from "@/components/home/year-packages-section";
import { FaqSection } from "@/components/home/faq-section";
import { FinalCtaSection } from "@/components/home/final-cta-section";

export default function HomePage() {
  return (
    <>
      <SiteHeader active="home" />

      {/* Sticky In-Page Segment Jumper: Instant Navigation across All Content */}
      <SectionNav />

      <main className="flex-1 bg-white">
        {/* 1. Hero: Strategic Value & Key Metrics Ledger */}
        <HeroSection />

        {/* 2. Interactive Curricula Explorer: 6 Tracks in a Clean Split Hub */}
        <InteractiveTrackExplorer />

        {/* 3. Recruiter Benchmarks: Accurate Vector SVGs & Lab Showcases */}
        <RecruiterShowcaseSection />

        {/* 4. Executive Pillars: 3-Tab Hub for Pedagogy, Rigor, & Free Pilot */}
        <ExecutivePillarsHub />

        {/* 5. Four-Year Progression Roadmap Matrix */}
        <YearPackagesSection />

        {/* 6. Frequently Answered Questions Accordion */}
        <FaqSection />

        {/* 7. Final Institutional Pilot Invitation */}
        <FinalCtaSection />
      </main>

      <SiteFooter />
    </>
  );
}
