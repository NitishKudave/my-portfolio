import type { Metadata } from "next";
import { Sora, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import CommandPalette from "@/components/CommandPalette";
import ThemeSync from "@/components/ThemeProvider";
import SpatialScene3D from "@/components/SpatialScene3D";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nitish Mohan Kudave — Full Stack Developer",
  description:
    "Full Stack Developer in Pune building web platforms, backend APIs, and cross-platform mobile apps with Python, Django, React, Next.js, Flutter, and AWS.",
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
      data-theme="dark"
      suppressHydrationWarning
      className={`${sora.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeSync />
        <SpatialScene3D />
        <ScrollProgress />
        <Navbar />
        <CommandPalette />
        {children}
        <Footer />
      </body>
    </html>
  );
}
