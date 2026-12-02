import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import CommandPalette from "@/components/CommandPalette";
import ThemeSync from "@/components/ThemeProvider";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nitish Mohan Kudave — Full Stack Developer",
  description:
    "Full Stack Developer specializing in Python, Django, React.js, Next.js, Flutter, and AWS. Designing and building reliable web platforms and mobile products.",
  keywords: [
    "Nitish Mohan Kudave",
    "Full Stack Developer",
    "Python",
    "Django",
    "React.js",
    "Next.js",
    "Flutter",
    "AWS",
    "Portfolio",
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
      data-theme="light"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeSync />
        <ScrollProgress />
        <Navbar />
        <CommandPalette />
        {children}
        <Footer />
      </body>
    </html>
  );
}
