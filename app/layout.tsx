import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Nexcool Refrigeration Zimbabwe",
    template: "%s | Nexcool Refrigeration",
  },
  description:
    "Zimbabwe's trusted manufacturer of commercial butchery equipment — meat display freezers, deep freezers, cold rooms, bandsaws, and professional AC installation & repair.",
  keywords: [
    "butchery equipment Zimbabwe",
    "meat display freezer",
    "cold room Zimbabwe",
    "commercial deep freezer",
    "bandsaw machine",
    "AC installation Harare",
    "Nexcool Refrigeration",
  ],
  openGraph: {
    title: "Nexcool Refrigeration Zimbabwe",
    description:
      "Commercial refrigeration & butchery equipment. Cold rooms, display freezers, bandsaws, AC installation & repair. Serving Zimbabwe 24/7.",
    type: "website",
    locale: "en_ZW",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta name="apple-mobile-web-app-title" content="Nexcool" />
      </head>
      <body
        className={`${inter.variable} ${sora.variable} font-sans bg-brand-charcoal text-brand-white antialiased overflow-x-hidden`}
      >
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
