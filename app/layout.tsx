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
  title: "Abhishek Perumalla | Software Engineer · AI/ML & Computer Vision",
  description:
    "Software Engineer at CSI Global in Hyderabad. Explore applied AI, computer vision, LLM fine-tuning, and Python backend projects including QUEN-AI and Purva Laksana.",
  keywords: [
    "Abhishek Perumalla",
    "Perumalla Abhishek",
    "Generative AI",
    "LLM Fine-Tuning",
    "FastAPI",
    "Software Engineer",
    "CSI Global",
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
  authors: [{ name: "Abhishek Perumalla" }],
  metadataBase: new URL('https://portfolio-three-omega-ahkmg9l6l4.vercel.app'),
  alternates: { canonical: '/' },
  openGraph: {
    title: "Abhishek Perumalla | Software Engineer · AI/ML & Computer Vision",
    description:
      "Applied AI, computer vision, LLM fine-tuning and backend engineering projects by Abhishek Perumalla.",
    type: "website",
    url: '/',
    siteName: 'Abhishek Perumalla | Portfolio',
    images: [{ url: '/social-preview.png', width: 1200, height: 630, alt: 'Abhishek Perumalla — Software Engineer, Applied AI and Computer Vision' }],
  },
  twitter: { card: "summary_large_image", images: ["/social-preview.png"] },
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
