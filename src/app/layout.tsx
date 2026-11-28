import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "ClosePrep: Placement-Focused Technical Training",
    template: "%s · ClosePrep",
  },
  description:
    "Hands-on Competitive Programming, Open-Source Development, Hackathons, and Applied AI training directly on campus for engineering colleges.",
  authors: [{ name: "ClosePrep Technologies" }],
  metadataBase: new URL("https://closeprep.in"),
  openGraph: {
    type: "website",
    siteName: "ClosePrep",
    title: "ClosePrep: Placement-Focused Technical Training",
    description:
      "Hands-on Competitive Programming, Open-Source Development, Hackathons, and Applied AI training directly on campus for engineering colleges.",
    url: "https://closeprep.in/",
  },
  twitter: {
    card: "summary_large_image",
    title: "ClosePrep: Placement-Focused Technical Training",
    description:
      "Hands-on Competitive Programming, Open-Source Development, Hackathons, and Applied AI training directly on campus for engineering colleges.",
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
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="font-sans min-h-full flex flex-col bg-white text-[#171717]">
        {children}
      </body>
    </html>
  );
}
