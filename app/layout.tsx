import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import TechCursor from "@/components/TechCursor";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Husni Mubarok — Information Systems & Full-Stack Web Developer",
  description:
    "Interactive personal portfolio of Husni Mubarok, Information Systems Student at UISI and Full-Stack Web Developer crafting scalable, high-craft web applications.",
  keywords: [
    "Husni Mubarok",
    "Portfolio",
    "Full-Stack Developer",
    "Information Systems",
    "UISI",
    "Next.js",
    "Supabase",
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
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="font-sans antialiased selection:bg-indigo-500/30 selection:text-indigo-200"
      >
        {children}
        <TechCursor />
      </body>
    </html>
  );
}
