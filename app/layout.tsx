import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Kraft Agency - AI Digital Marketing in Galway | SEO & Web Design",
  description: "Leading AI digital marketing agency in Galway, Ireland. Expert SEO, web development, social media marketing, and AI-powered solutions. 9 years of proven results.",
  keywords: "AI digital marketing Galway, SEO Galway, web design Ireland, AI marketing agency, Kraft Agency",
  authors: [{ name: "Kraft Agency" }],
  openGraph: {
    type: "website",
    locale: "en_IE",
    url: "https://kraftagency.ie",
    siteName: "Kraft Agency",
    title: "Kraft Agency - AI Digital Marketing in Galway",
    description: "Expert AI-powered digital marketing services in Galway. SEO, web development, and growth strategies that deliver results.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kraft Agency - AI Digital Marketing in Galway",
    description: "Expert AI-powered digital marketing services. 9 years of proven results.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} min-h-screen selection:bg-kraft-accent selection:text-white`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
