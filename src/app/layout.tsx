import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "ClosePrep | Technical Learning Maps for Placement Prep",
    template: "%s · ClosePrep",
  },
  description:
    "Explore structured learning paths in data structures, system design, full-stack engineering, and applied AI, with practical placement training for students and colleges.",
  authors: [{ name: "ClosePrep Technologies" }],
  metadataBase: new URL("https://closeprep.in"),
  openGraph: {
    type: "website",
    siteName: "ClosePrep",
    title: "ClosePrep | Technical Learning Maps for Placement Prep",
    description:
      "Explore structured learning paths in data structures, system design, full-stack engineering, and applied AI, with practical placement training for students and colleges.",
    url: "https://closeprep.in/",
  },
  twitter: {
    card: "summary_large_image",
    title: "ClosePrep | Technical Learning Maps for Placement Prep",
    description:
      "Explore structured learning paths in data structures, system design, full-stack engineering, and applied AI, with practical placement training for students and colleges.",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/logo.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#fcfcfa",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="font-sans min-h-full flex flex-col bg-[#fcfcfa] text-[#111a16]">
        {children}
      </body>
    </html>
  );
}
