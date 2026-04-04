import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EmergencyBanner from "@/components/EmergencyBanner";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FW Scam Shield — Protecting Fort Worth Residents from Fraud",
  description:
    "Help Fort Worth residents — especially seniors — identify, report, and protect themselves from scams and phishing attacks.",
  openGraph: {
    title: "FW Scam Shield",
    description:
      "Protecting Fort Worth residents from fraud and scams. Browse known scams, report suspicious activity, and test your scam awareness.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body className="min-h-screen flex flex-col" style={{ fontFamily: "Inter, system-ui, sans-serif" }}>
        <EmergencyBanner />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
