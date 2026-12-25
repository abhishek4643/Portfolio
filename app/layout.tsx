import type { Metadata } from "next";
import "./globals.css";
import { Oxanium, JetBrains_Mono } from "next/font/google";
import CustomCursor from "@/components/CustomCursor";

const oxanium = Oxanium({
  subsets: ["latin"],
  variable: "--font-oxanium",
  weight: ["200", "300", "400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Perumalla Abhishek | Software Engineer & AI Developer",
  description:
    "Software Engineer at CSI Global working with HSBC in Hyderabad. Building reliable banking software alongside AI, Computer Vision, and full-stack applications with PyTorch, OpenCV, Flask, React, and React Native.",
  keywords: [
    "Perumalla Abhishek",
    "Software Engineer",
    "CSI Global",
    "HSBC",
    "AI Developer",
    "Computer Vision Engineer",
    "PyTorch",
    "OpenCV",
    "Flask",
    "React",
    "React Native",
    "Python Developer",
    "Machine Learning",
    "Hyderabad",
  ],
  authors: [{ name: "Perumalla Abhishek" }],
  openGraph: {
    title: "Perumalla Abhishek | Software Engineer & AI Developer",
    description:
      "Software Engineer at CSI Global (HSBC) in Hyderabad — building reliable software, AI, and Computer Vision applications.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${oxanium.variable} ${jetbrainsMono.variable}`}>
      <body className="antialiased selection:bg-[#00FF87]/30 selection:text-white font-sans text-sm md:text-base bg-[#0B0F14] text-[#F8FAFC]">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
