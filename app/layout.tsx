import type { Metadata } from "next";
import { Oswald, Inter } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dunavant Engineering & Construction | Civil Site Work — Southside Virginia",
  description:
    "Family-owned civil contractor serving Southside Virginia since 1965. Grading, paving, excavation, site development, and site utilities for industrial, commercial, and institutional projects.",
  keywords:
    "civil contractor, grading, paving, excavation, site development, Halifax VA, Danville VA, Southside Virginia, construction",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${oswald.variable} ${inter.variable}`}>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
