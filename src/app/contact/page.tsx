import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock, ShieldCheck, CheckCircle2 } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CollegeInquiryForm } from "@/components/forms/college-inquiry-form";
import { BRAND_CONFIG } from "@/lib/brand";
import { TechBadge } from "@/components/ui/tech-badge";
import { CornerCrosshairs } from "@/components/ui/corner-crosshairs";
import { CardDotPattern, DotCluster } from "@/components/ui/card-dots";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";

export const metadata: Metadata = {
  title: "Contact & Free Pilot Booking · ClosePrep",
  description:
    "Request a 100% free introductory technical training pilot session for your engineering college, or connect directly with our academic partnerships team.",
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader active="contact" />

      <main className="min-h-screen bg-white py-12 sm:py-20 lg:py-28 text-[#04432e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 space-y-10 sm:space-y-16">
          {/* Header with Vast Breathing Room */}
          <div className="text-center max-w-4xl mx-auto space-y-3 sm:space-y-5">
            <TechBadge variant="subtle" className="tracking-[0.14em] sm:tracking-[0.18em] text-[10px] sm:text-xs">
              [DISPATCH] // INSTITUTIONAL PARTNERSHIPS
            </TechBadge>
            <h1 className="text-3xl sm:text-5xl lg:text-7xl font-normal text-[#04432e] tracking-tight leading-[1.08]">
              Request a Free Campus <br />
              <span className="font-serif italic text-neutral-400">Pilot Workshop</span>
            </h1>
            <p className="text-xs sm:text-sm md:text-base text-neutral-600 leading-relaxed font-sans font-normal max-w-2xl mx-auto pt-1">
              Experience our instructors, live coding pedagogy, and assessment diagnostic reports on your college campus with zero financial commitment.
            </p>
          </div>

          {/* Form and Contact Info Grid with Generous Gaps */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Form */}
            <div className="lg:col-span-7">
              <CollegeInquiryForm />
            </div>

            {/* Right Column: Contact Details & Pilot Commitment */}
            <div className="lg:col-span-5 space-y-6 sm:space-y-8">
              {/* Pilot Commitment Box (Refined Light Architectural Card) */}
              <div className="relative bg-[#FAFAF9] border border-black/[0.08] rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 space-y-5 sm:space-y-6 luxury-card overflow-hidden">
                <CardDotPattern />
                <CornerCrosshairs size="md" />

                <div className="relative z-10 flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-mono font-semibold bg-white border border-black/[0.06] text-black uppercase tracking-wider">
                    <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[1.5]" />
                    <span>The ClosePrep Guarantee</span>
                  </div>
                  <DotCluster rows={2} cols={3} />
                </div>

                <h3 className="relative z-10 text-xl sm:text-2xl font-normal text-black tracking-tight">
                  100% Free Campus Pilot
                </h3>

                <p className="relative z-10 text-xs sm:text-sm text-neutral-600 leading-relaxed font-sans font-normal">
                  Select any single domain (Algorithms, Software Systems, Machine Learning, DBMS, System Design, or Aptitude) for a full live introductory laboratory session.
                </p>

                <ul className="relative z-10 space-y-3 text-xs sm:text-sm text-neutral-700 pt-1 font-sans">
                  <li className="flex items-start gap-2.5 sm:gap-3">
                    <CheckCircle2 className="w-4 h-4 text-black shrink-0 mt-0.5 stroke-[1.5]" />
                    <span>Zero institutional budget or contractual lock-in</span>
                  </li>
                  <li className="flex items-start gap-2.5 sm:gap-3">
                    <CheckCircle2 className="w-4 h-4 text-black shrink-0 mt-0.5 stroke-[1.5]" />
                    <span>Live code synthesis on empty screens — strictly no slide decks</span>
                  </li>
                  <li className="flex items-start gap-2.5 sm:gap-3">
                    <CheckCircle2 className="w-4 h-4 text-black shrink-0 mt-0.5 stroke-[1.5]" />
                    <span>Complete TPO diagnostic benchmark scorecard dispatched post-session</span>
                  </li>
                </ul>
              </div>

              {/* Direct Reach Out Card */}
              <div className="group relative bg-white border border-black/[0.06] rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 space-y-5 sm:space-y-6 luxury-card overflow-hidden">
                <CardDotPattern />
                <CornerCrosshairs size="sm" />

                <div className="relative z-10 flex items-center justify-between">
                  <h3 className="text-xs font-mono font-semibold text-black uppercase tracking-[0.16em]">
                    Direct Coordinates
                  </h3>
                  <DotCluster rows={2} cols={3} />
                </div>

                <div className="relative z-10 space-y-5 text-sm text-neutral-600">
                  <div className="flex items-start gap-4">
                    <Mail className="w-4 h-4 text-neutral-800 shrink-0 mt-1 stroke-[1.5]" />
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 block mb-0.5">
                        Academic Inquiries
                      </span>
                      <a
                        href={`mailto:${BRAND_CONFIG.contact.email}`}
                        className="text-black font-mono font-medium hover:underline text-xs"
                      >
                        {BRAND_CONFIG.contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Phone className="w-4 h-4 text-neutral-800 shrink-0 mt-1 stroke-[1.5]" />
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 block mb-0.5">
                        Direct Line
                      </span>
                      <a
                        href={`tel:${BRAND_CONFIG.contact.phone.replace(/\s+/g, "")}`}
                        className="text-black font-mono font-medium hover:underline text-xs"
                      >
                        {BRAND_CONFIG.contact.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <MapPin className="w-4 h-4 text-neutral-800 shrink-0 mt-1 stroke-[1.5]" />
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 block mb-0.5">
                        Headquarters
                      </span>
                      <span className="text-black text-xs font-mono">
                        {BRAND_CONFIG.contact.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Clock className="w-4 h-4 text-neutral-800 shrink-0 mt-1 stroke-[1.5]" />
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 block mb-0.5">
                        Response SLA
                      </span>
                      <span className="text-black text-xs font-mono">
                        Within 24 business hours for college placement cells
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Campus Pilot Experience Image Showcase */}
          <div className="pt-6">
            <ImagePlaceholder
              label="Introductory Workshop & Assessment Evaluation"
              category="CAMPUS_PILOT_DISPATCH"
              aspect="21/9"
              caption="Zero-risk introductory pilot session delivered on campus for engineering students."
            />
          </div>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
