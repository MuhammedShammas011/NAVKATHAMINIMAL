import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserratHeadings = Montserrat({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["900"],
});

const montserratSans = Montserrat({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Navkatha | Contemporary Architectural Design Studio, Bengaluru",
  description: "Experience spatial storytelling, calm luxury, atmosphere, and modern architectural minimalism. Custom-crafted environments grounding contemporary Indian architecture.",
  keywords: ["Navkatha Studio", "Contemporary Architecture Bengaluru", "Luxury Indian Architecture", "Minimalist architects Bangalore", "Spatial narrative", "Kota stone", "Teakwood architecture"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${montserratHeadings.variable} ${montserratSans.variable}`}>
      <body style={{ backgroundColor: 'var(--cream)', color: 'var(--charcoal)', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        {children}
      </body>
    </html>
  );
}
