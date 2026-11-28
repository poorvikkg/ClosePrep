export const BRAND_NAME = "ClosePrep";

export const BRAND_CONFIG = {
  name: BRAND_NAME,
  shortName: BRAND_NAME,
  legalName: `${BRAND_NAME} Technologies`,
  tagline: "Placement-Focused Technical Training for Engineering Colleges",
  subTagline:
    "2-day free on-campus technical training. Pick any topic. Review the impact, then decide on full-time partnership.",

  pilotHeadline: "2-Day Free On-Campus Trial Workshop",
  pilotDescription:
    "We teach on your college campus for 2 days 100% free of charge on any topic you choose (DSA, Full-Stack, System Design, or AI/ML). Review our impact before committing any budget.",

  contact: {
    email: "poorvik935@gmail.com",
    supportEmail: "poorvik935@gmail.com",
    phone: "+91 8867070511",
    location: "Mangaluru, Karnataka, India",
    workingHours: "Monday – Saturday: 9:00 AM – 7:00 PM IST",
    responseTime: "Guaranteed response within 24 hours",
  },

  socials: {
    linkedin: "https://linkedin.com/company/closeprep",
    github: "https://github.com/closeprep",
  },

  pillars: [
    "2-Day 100% Free On-Campus Trial",
    "Flexible Topic Choice (DSA, Full-Stack, System Design, AI/ML)",
    "Contest-Grade Instructors (LeetCode Guardian, Nucleus Tech Leads)",
    "Review Student Outcomes, Then Hire Full-Time",
  ],
} as const;

export const NAV_ITEMS = [
  { id: "trial", label: "2-Day Trial", href: "#trial" },
  { id: "team", label: "The Team", href: "#team" },
  { id: "topics", label: "Topics", href: "#topics" },
  { id: "track-record", label: "Track Record", href: "#track-record" },
  { id: "contact", label: "Book Trial", href: "#contact" },
] as const;
