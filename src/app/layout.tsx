import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    template: "%s | GreenLink",
    default: "GreenLink – Hitta rätt golfklubb i Sverige",
  },
  description:
    "Jämför golfklubbar, medlemskap, priser och väntetider över hela Sverige. Hitta klubben som passar just dig.",
  keywords: ["golfklubb", "golf", "medlemskap", "Sverige", "väntelista", "nybörjare"],
  openGraph: {
    siteName: "GreenLink",
    locale: "sv_SE",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sv" className={inter.variable}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
