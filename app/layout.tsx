import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Smith County Watchdog",
  description:
    "A transparency directory for Smith County, Texas — quickly access meeting agendas for county, city, school, and special district governing bodies.",
  keywords: [
    "Smith County",
    "Texas",
    "government transparency",
    "meeting agendas",
    "public records",
    "Tyler Texas",
  ],
  openGraph: {
    title: "Smith County Watchdog",
    description: "Transparency in local governance starts here.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
