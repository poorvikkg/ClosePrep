export const BRAND_NAME = "ClosePrep";

export const BRAND_CONFIG = {
  name: BRAND_NAME,
  shortName: BRAND_NAME,
  legalName: `${BRAND_NAME} Technologies`,
  tagline: "Placement-Focused Technical Training for Engineering Colleges",
  subTagline:
    "Hands-on Competitive Programming, Open-Source Development, Hackathons, and Applied AI training directly on campus.",

  pilotHeadline: "100% Free Introductory Pilot Training",
  pilotDescription:
    "Evaluate our instructors and curriculum firsthand. Choose one full introductory module for your student batch at zero cost or institutional commitment.",

  contact: {
    email: "poorvik935@gmail.com",
    supportEmail: "poorvik935@gmail.com",
    phone: "+91 8867070511",
    altPhone: "+91 8867070511",
    location: "Mangaluru, Karnataka, India",
    address: "Mangaluru, Karnataka",
    workingHours: "Monday – Saturday: 9:00 AM – 7:00 PM IST",
    responseTime: "Guaranteed response within 24 business hours",
  },

  socials: {
    linkedin: "https://linkedin.com/company/closeprep",
    github: "https://github.com/closeprep",
    twitter: "https://twitter.com/closeprep",
    youtube: "https://youtube.com/@closeprep",
  },

  pillars: [
    "Competitive Programming & OA Clearing",
    "Open-Source Contributions & Hackathons",
    "Kaggle-Standard Applied AI & ML",
    "Zero-Obligation Free Introductory Pilot",
  ],
} as const;

export const NAV_ITEMS = [
  { id: "programs", label: "Programs", href: "/programs" },
  { id: "for-colleges", label: "For Colleges", href: "/for-colleges" },
  { id: "about", label: "About", href: "/about" },
  { id: "contact", label: "Contact", href: "/contact" },
] as const;