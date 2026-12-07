import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BRAND_CONFIG } from "@/lib/brand";
import { Logo } from "./logo";

const PROGRAM_LINKS = [
  { label: "Data Structures & Algorithms", href: "/programs/dsa" },
  { label: "High-Scale System Design", href: "/programs/system-design" },
  { label: "Full-Stack Engineering", href: "/programs/full-stack" },
  { label: "Applied AI & Machine Learning", href: "/programs/ai-ml" },
];

export function SiteFooter() {
  return (
    <footer className="bg-[#061811] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-8 sm:py-16 lg:grid-cols-4 lg:px-14">
        <div className="sm:col-span-2 lg:col-span-1">
          <Link href="/" className="inline-flex" aria-label="ClosePrep home">
            <Logo inverted />
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/70">
            Practical placement preparation through hands-on technical learning for engineering students and colleges.
          </p>
        </div>

        <div>
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-300/80">
            Learning paths
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-white/75">
            {PROGRAM_LINKS.map((link) => (
              <li key={link.href}>
                <Link className="transition-colors hover:text-white" href={link.href}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-300/80">
            ClosePrep
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-white/75">
            <li><Link className="transition-colors hover:text-white" href="/programs">All programs</Link></li>
            <li><Link className="transition-colors hover:text-white" href="/for-colleges">For colleges</Link></li>
            <li><Link className="transition-colors hover:text-white" href="/about">About us</Link></li>
            <li><Link className="transition-colors hover:text-white" href="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-300/80">
            For colleges
          </h2>
          <p className="mt-4 text-sm leading-6 text-white/70">
            Bring a two-day, hands-on workshop to your campus and explore a longer training partnership.
          </p>
          <Link
            href="/contact"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20"
          >
            Book a free campus trial <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-14">
          <span>© {new Date().getFullYear()} {BRAND_CONFIG.legalName}. All rights reserved.</span>
          <span>{BRAND_CONFIG.contact.location}</span>
        </div>
      </div>
    </footer>
  );
}
