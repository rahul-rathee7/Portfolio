import type { Metadata, Viewport } from "next";
import { Inter, Manrope, Sora, Space_Grotesk } from "next/font/google";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F4F0E8",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Rahul Rathee — Python AI Engineer & Backend Developer",
  description:
    "Neo-editorial portfolio of Rahul Rathee — Python AI Engineer & Backend Developer specializing in FastAPI, Agentic AI, Hybrid RAG, Event-Driven Architecture, Kafka, and AWS.",
  keywords: [
    "Rahul Rathee",
    "Python AI Engineer",
    "Backend Developer",
    "FastAPI",
    "Generative AI",
    "Agentic AI",
    "RAG",
    "pgvector",
    "Apache Kafka",
    "Distributed Systems",
    "V-Patrol",
  ],
  authors: [{ name: "Rahul Rathee", url: "https://github.com/rahul-rathee7" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "Rahul Rathee — Python AI Engineer & Backend Developer",
    description:
      "I engineer intelligence into reality — Python backend systems, event-driven pipelines, and practical AI.",
    siteName: "Rahul Rathee · RR.DEV",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rahul Rathee — Python AI Engineer & Backend Developer",
    description:
      "I engineer intelligence into reality — Python backend systems, event-driven pipelines, and practical AI.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${sora.variable} ${spaceGrotesk.variable} ${manrope.variable} ${inter.variable} bg-[#F4F0E8] text-[#172C48] font-sans antialiased selection:bg-[#C9F36A] selection:text-[#172C48]`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-full focus:bg-[#526EF5] focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:outline-none focus:ring-2 focus:ring-[#172C48]"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
