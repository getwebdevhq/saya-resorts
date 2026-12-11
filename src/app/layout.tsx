import type { Metadata } from "next";
import localFont from "next/font/local";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import "./globals.css";

// Self-hosted variable sans font (every weight from one file, no build-time network fetch).
const sans = localFont({
  src: "./fonts/plus-jakarta-sans-latin-wght-normal.woff2",
  variable: "--font-jakarta",
  weight: "200 800",
  style: "normal",
  display: "swap",
});

// Self-hosted italic serif reserved for accent words inside headlines.
const serif = localFont({
  src: [
    {
      path: "./fonts/cormorant-garamond-latin-400-italic.woff2",
      weight: "400",
      style: "italic",
    },
    {
      path: "./fonts/cormorant-garamond-latin-500-italic.woff2",
      weight: "500",
      style: "italic",
    },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Saya Forest Resort, Alibaug — Luxury Forest Sanctuary & Suites",
  description:
    "Saya Forest Resort is a serene luxury forest retreat in Alibaug. Featuring signature Forest Suites, private 3BHK villas, and curated rooms immersed in ancient trees. Check live availability on WhatsApp.",
  keywords: [
    "Saya Forest Resort Alibaug",
    "Forest Suite Alibaug",
    "luxury resort Alibaug",
    "forest resort near Mumbai",
    "3BHK villa Alibaug",
    "Mandwa jetty resorts",
  ],
  icons: {
    icon: "/images/saya-logo.png",
    apple: "/images/saya-logo.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${serif.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-forest-bg font-sans text-forest-text selection:bg-forest-green selection:text-forest-bg">
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
