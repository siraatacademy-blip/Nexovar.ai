import type { Metadata } from "next";

import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";



export const metadata: Metadata = {
  title: {
    default: "Nexovar.ai — Scale AI With High-Quality Human Data",
    template: "%s | Nexovar.ai",
  },
  description:
    "Nexovar.ai delivers premium AI data collection, annotation, and intelligent automation solutions for enterprises and AI companies worldwide.",
  keywords: ["AI data collection","data annotation","AI training data","human-in-the-loop","AI agents","AI automation"],
  openGraph: {
    type: "website",
    title: "Nexovar.ai — Scale AI With High-Quality Human Data",
    description: "Premium AI data collection, annotation, and automation for the world's leading AI companies.",
    siteName: "Nexovar.ai",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`antialiased bg-[#020208] text-white`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
