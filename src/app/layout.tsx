import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Mehfuj — Full-Stack Developer",
    template: "%s | Mehfuj",
  },
  description:
    "Full-stack web developer specializing in Next.js, TypeScript, Node.js, and refined light-glass user interfaces. Building fast, scalable, mobile-first digital products.",
  keywords: [
    "Mehfuj",
    "Full-Stack Developer",
    "Next.js Developer",
    "React",
    "TypeScript",
    "Node.js",
    "Web Portfolio",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans text-slate-900 antialiased">
        {/* Fixed soft light-glass ambient background */}
        <div
          aria-hidden="true"
          className="ambient-canvas fixed inset-0 -z-20 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="subtle-grid fixed inset-0 -z-10 pointer-events-none opacity-70"
        />
        <div
          aria-hidden="true"
          className="fixed -top-28 left-1/4 -z-10 h-96 w-96 rounded-full bg-sky-200/35 blur-3xl animate-float pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="fixed bottom-12 right-12 -z-10 h-80 w-80 rounded-full bg-indigo-200/30 blur-3xl animate-float-delayed pointer-events-none"
        />

        <div className="relative flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1 pt-24 sm:pt-28">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
