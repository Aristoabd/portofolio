import "./globals.css";
import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const oswald = Oswald({ subsets: ["latin"], variable: "--font-oswald" });

export const metadata: Metadata = {
  title: "Aristo Talin | Creative Developer",
  description: "Portfolio of Aristo Talin Coeputra, a Creative Developer specializing in Next.js, GSAP, and Interactive UI.",
  keywords: ["Aristo Talin", "Web Developer", "Next.js", "React", "Portfolio"],
  openGraph: {
    title: "Aristo Talin - Creative Developer",
    description: "Check out my interactive portfolio.",
    images: ["/og-image.png"], 
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${oswald.variable} font-sans bg-[#020617] text-white`}>
        {children}
      </body>
    </html>
  );
}