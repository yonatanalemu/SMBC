import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import StickyLogo from "@/components/StickyLogo";
import AdmissionsOverlay from "@/components/AdmissionsOverlay";
import { AdmissionsProvider } from "@/context/AdmissionsContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sitti Medical and Business College | SMBC",
  description:
    "Setting the global standard for higher education in Ethiopia. Experience a curriculum designed for impact, delivered by the nation's most outstanding faculty.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        <AdmissionsProvider>
          <StickyLogo />
          <AdmissionsOverlay />
          {children}
        </AdmissionsProvider>
      </body>
    </html>
  );
}
