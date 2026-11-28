import React from "react";

interface LogoProps {
  className?: string;
  size?: number;
}

export function GoogleLogo({ className = "", size = 24 }: LogoProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      aria-label="Google"
    >
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
    </svg>
  );
}

export function MicrosoftLogo({ className = "", size = 24 }: LogoProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      aria-label="Microsoft"
    >
      <rect x="1.5" y="1.5" width="9.5" height="9.5" />
      <rect x="13" y="1.5" width="9.5" height="9.5" />
      <rect x="1.5" y="13" width="9.5" height="9.5" />
      <rect x="13" y="13" width="9.5" height="9.5" />
    </svg>
  );
}

export function AppleLogo({ className = "", size = 24 }: LogoProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      aria-label="Apple"
    >
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.62-.75 1.04-1.8.92-2.87-.9.04-2 .6-2.64 1.36-.56.65-1.06 1.71-.93 2.75 1.01.08 2.03-.49 2.65-1.24z" />
    </svg>
  );
}

export function MetaLogo({ className = "", size = 24 }: LogoProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      aria-label="Meta"
    >
      <path d="M16.96 7.43c-1.72 0-3.32.74-4.96 2.48-1.64-1.74-3.24-2.48-4.96-2.48-3.4 0-6.04 2.8-6.04 6.57 0 4.12 3.08 7.82 6.64 7.82 2.06 0 3.75-.98 5.16-2.82 1.41 1.84 3.1 2.82 5.16 2.82 3.56 0 6.64-3.7 6.64-7.82 0-3.77-2.64-6.57-6.04-6.57zm-9.32 12.18c-2.48 0-4.44-2.73-4.44-5.61 0-2.63 1.76-4.59 4.12-4.59 1.44 0 2.82.72 4.2 2.43-2.08 3.5-3.32 7.77-3.88 7.77zm11.24 0c-.56 0-1.8-4.27-3.88-7.77 1.38-1.71 2.76-2.43 4.2-2.43 2.36 0 4.12 1.96 4.12 4.59 0 2.88-1.96 5.61-4.44 5.61z" />
    </svg>
  );
}

export function AmazonLogo({ className = "", size = 24 }: LogoProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      aria-label="Amazon"
    >
      <path d="M13.92 14.62c-2.58 1.92-6.33 2.93-9.56 2.93-4.54 0-8.62-1.63-11.71-4.36-.24-.21-.03-.5.25-.34 3.33 1.93 7.42 3.09 11.58 3.09 2.88 0 6.13-.75 9.07-2.3.44-.24.78.19.37.98z" transform="translate(4, 0)" />
      <path d="M18.89 16.92c-.37-.47-2.43-.22-3.36-.11-.28.03-.33-.2-.08-.37 1.63-1.14 4.3-.81 4.61-.42.32.38-.08 3.06-1.61 4.34-.23.2-.42.09-.31-.17.37-.88 1.12-2.8 0.75-3.27z" transform="translate(4, 0)" />
      <path d="M12.43 3.65c-2.72 0-4.63 1.74-4.63 4.07 0 2.4 1.76 3.62 4.09 3.62 1.93 0 3.19-.89 3.84-1.91v1.65h2.24V4.02h-2.24v1.54c-.75-1.12-2-1.91-3.3-1.91zm.64 6.01c-1.4 0-2.3-.89-2.3-2.09 0-1.25.96-2.12 2.3-2.12 1.34 0 2.24.87 2.24 2.12 0 1.2-.9 2.09-2.24 2.09z" />
    </svg>
  );
}

export function UberLogo({ className = "", size = 24 }: LogoProps) {
  return (
    <svg
      viewBox="0 0 60 20"
      width={size * 2.5}
      height={size}
      fill="currentColor"
      className={className}
      aria-label="Uber"
    >
      <path d="M0 0h3.8v9.5c0 3.4 2.3 5.4 5.7 5.4s5.7-2 5.7-5.4V0H19v9.5c0 5.6-4.1 8.9-9.5 8.9S0 15.1 0 9.5V0z" />
      <path d="M22.5 0h7.6c3.8 0 6.3 2.1 6.3 5.3 0 2.1-1.1 3.7-2.9 4.5 2.3.8 3.7 2.6 3.7 5.1 0 3.6-2.8 5.7-6.9 5.7h-7.8V0zm3.8 3.3v4.6h3.6c1.6 0 2.7-.9 2.7-2.3 0-1.4-1.1-2.3-2.7-2.3h-3.6zm0 7.9v5.9h4c1.8 0 3.1-1 3.1-2.9s-1.3-3-3.1-3h-4z" />
      <path d="M40.5 0h11.4v3.5h-7.6v3.8h6.8v3.5h-6.8v4.1h7.9v3.5H40.5V0z" />
      <path d="M54.5 0h7.6c3.8 0 6.3 2.1 6.3 5.3 0 2.5-1.5 4.3-3.8 4.9l4.5 8.2h-4.3l-4.1-7.7h-2.4v7.7h-3.8V0zm3.8 3.3v4.1h3.6c1.6 0 2.7-.8 2.7-2s-1.1-2.1-2.7-2.1h-3.6z" transform="scale(0.85)" />
    </svg>
  );
}

export function StripeLogo({ className = "", size = 24 }: LogoProps) {
  return (
    <svg
      viewBox="0 0 60 25"
      width={size * 2.4}
      height={size}
      fill="currentColor"
      className={className}
      aria-label="Stripe"
    >
      <path d="M59.64 14.28c0-4.47-2.18-8.03-6.43-8.03-4.28 0-6.84 3.56-6.84 8 0 5.26 3.03 7.98 7.39 7.98 2.13 0 3.74-.48 4.96-1.17V17.8c-1.22.6-2.58.97-4.22.97-1.68 0-3.15-.65-3.34-2.58h8.42c0-.3.06-1.22.06-1.91zm-8.5-1.65c.08-1.74 1.1-2.47 2.05-2.47.93 0 1.93.73 2.01 2.47h-4.06zM39.69 6.25h4.63v15.7h-4.63V6.25zm.02-4.94L44.34 0v3.74l-4.63 1.34V1.31zm-6.27 7.74c-.65-.45-1.74-.83-2.9-.83-2.02 0-3.31 1.05-3.31 2.59 0 3.86 5.3 3.25 5.3 6.64 0 1.6-1.34 2.54-3.33 2.54-1.42 0-2.8-.52-3.84-1.18v-4.1c.97.64 2.28 1.15 3.4 1.15 1.97 0 3.03-.94 3.03-2.3 0-3.79-5.32-3.08-5.32-6.52 0-1.66 1.4-2.67 3.37-2.67 1.35 0 2.52.37 3.6.93v3.75zM22.25 8.92v-2.67h-4.63v15.7h4.63v-9.33c1.07-1.4 2.87-1.35 3.46-1.22V6.25c-.65-.13-2.6-.4-3.46 2.67zM11.66 4.94V6.25H7.72v10.5c0 1.97 1.5 2.65 3.3 2.65.98 0 1.7-.15 2.1-.37v-3.7c-.38.15-.9.27-1.47.27-.72 0-1.13-.3-1.13-1.1V9.9h2.6V6.25h-2.6V4.94z" />
    </svg>
  );
}

export function AtlassianLogo({ className = "", size = 24 }: LogoProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      aria-label="Atlassian"
    >
      <path d="M11.53 1.43c-.4-.6-1.28-.6-1.68 0L.27 16.21c-.44.66.03 1.54.84 1.54h7.24c.48 0 .91-.27 1.12-.7l2.06-15.62zm4.84 6.94l-3.32 9.4c-.18.52.2 1.07.75 1.07h7.38c.81 0 1.28-.88.84-1.54l-5.65-8.93z" />
    </svg>
  );
}

export function AdobeLogo({ className = "", size = 24 }: LogoProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      aria-label="Adobe"
    >
      <polygon points="14.56,2 9.25,16.5 13.12,16.5 14.56,12.6 18.5,12.6 19.94,16.5 24,16.5 " />
      <polygon points="0,2 5.62,16.5 10.31,16.5 4.81,2 " />
      <polygon points="24,2 18.38,16.5 13.69,16.5 19.19,2 " />
    </svg>
  );
}

export function CiscoLogo({ className = "", size = 24 }: LogoProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      aria-label="Cisco"
    >
      <rect x="2" y="8" width="2" height="8" rx="1" />
      <rect x="6" y="5" width="2" height="14" rx="1" />
      <rect x="10" y="2" width="2" height="20" rx="1" />
      <rect x="14" y="5" width="2" height="14" rx="1" />
      <rect x="18" y="8" width="2" height="8" rx="1" />
    </svg>
  );
}

export function OracleLogo({ className = "", size = 24 }: LogoProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      aria-label="Oracle"
    >
      <path d="M7.74 3.84C3.47 3.84 0 7.31 0 11.58s3.47 7.74 7.74 7.74h8.52c4.27 0 7.74-3.47 7.74-7.74s-3.47-7.74-7.74-7.74H7.74zm8.38 12.39H7.88c-2.6 0-4.71-2.11-4.71-4.71s2.11-4.71 4.71-4.71h8.24c2.6 0 4.71 2.11 4.71 4.71s-2.11 4.71-4.71 4.71z" />
    </svg>
  );
}

export function GoldmanSachsLogo({ className = "", size = 24 }: LogoProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      className={className}
      aria-label="Goldman Sachs"
    >
      <rect x="2" y="2" width="28" height="28" rx="4" strokeWidth="1.5" />
      <text
        x="16"
        y="15"
        textAnchor="middle"
        fontSize="10"
        fontWeight="bold"
        fontFamily="serif"
        fill="currentColor"
        stroke="none"
      >
        GS
      </text>
      <line x1="6" y1="21" x2="26" y2="21" strokeWidth="1" />
    </svg>
  );
}

export const FAMOUS_COMPANIES = [
  {
    id: "google",
    name: "Google",
    Logo: GoogleLogo,
    tier: "Tier-1 Tech",
    focus: "Hard Graphs, Dynamic Programming & Concurrency",
    oaPlatform: "HackerRank & Google CodeScreen",
    calibratedTrack: "DSA & System Design",
  },
  {
    id: "amazon",
    name: "Amazon",
    Logo: AmazonLogo,
    tier: "Tier-1 Tech",
    focus: "Trees, Two Pointers, LLD & High-Load Architecture",
    oaPlatform: "HackerRank OA1 & OA2",
    calibratedTrack: "DSA & Software Systems",
  },
  {
    id: "microsoft",
    name: "Microsoft",
    Logo: MicrosoftLogo,
    tier: "Tier-1 Tech",
    focus: "String Algorithms, Binary Search & Distributed Systems",
    oaPlatform: "Codility Online Tests",
    calibratedTrack: "DSA & Distributed Systems",
  },
  {
    id: "meta",
    name: "Meta",
    Logo: MetaLogo,
    tier: "Tier-1 Tech",
    focus: "Speed Algorithmic Drills, Caching & Graph Traversal",
    oaPlatform: "CodeSignal General Coding Framework",
    calibratedTrack: "DSA & Full-Stack Systems",
  },
  {
    id: "apple",
    name: "Apple",
    Logo: AppleLogo,
    tier: "Tier-1 Tech",
    focus: "OS Internals, Memory Management & Applied ML",
    oaPlatform: "Technical Screening Drills",
    calibratedTrack: "Systems & Machine Learning",
  },
  {
    id: "uber",
    name: "Uber",
    Logo: UberLogo,
    tier: "Product Leader",
    focus: "Real-Time Geo-Indexing, Microservices & Rate Limiters",
    oaPlatform: "CodeSignal Proctored Tests",
    calibratedTrack: "System Design & Web Systems",
  },
  {
    id: "stripe",
    name: "Stripe",
    Logo: StripeLogo,
    tier: "FinTech Infrastructure",
    focus: "Clean API Design, ACID Consistency & Ledger Architecture",
    oaPlatform: "Live IDE Debugging Rounds",
    calibratedTrack: "Full-Stack Software Development",
  },
  {
    id: "atlassian",
    name: "Atlassian",
    Logo: AtlassianLogo,
    tier: "Cloud Enterprise",
    focus: "Object-Oriented Design, SOLID Principles & Git Scale",
    oaPlatform: "Mettl & HackerRank Drills",
    calibratedTrack: "System Design & DBMS",
  },
  {
    id: "adobe",
    name: "Adobe",
    Logo: AdobeLogo,
    tier: "Creative Cloud",
    focus: "Computational Geometry, Rendering Pipelines & C++ STL",
    oaPlatform: "HackerEarth / Mettl",
    calibratedTrack: "Algorithms & Low-Level Design",
  },
  {
    id: "oracle",
    name: "Oracle",
    Logo: OracleLogo,
    tier: "Enterprise Cloud",
    focus: "Complex SQL, B-Tree Indexing & Transaction Isolation",
    oaPlatform: "Oracle Assessment Portal",
    calibratedTrack: "SQL & Database Architecture",
  },
  {
    id: "cisco",
    name: "Cisco",
    Logo: CiscoLogo,
    tier: "Networking & Cloud",
    focus: "Socket Programming, Network Protocols & Shell Scripting",
    oaPlatform: "HackerRank OA",
    calibratedTrack: "Software Systems & Aptitude",
  },
  {
    id: "goldman-sachs",
    name: "Goldman Sachs",
    Logo: GoldmanSachsLogo,
    tier: "Global Quant & Banking",
    focus: "Probability, Speed Math, Hard Dynamic Programming",
    oaPlatform: "HackerRank Quant & Coding OA",
    calibratedTrack: "Aptitude & DSA Problem Solving",
  },
];
