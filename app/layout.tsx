import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://darshan-engineering.vercel.app"),
  title: "Darshan S | Mechanical Engineering Portfolio & Digital Archive",
  description:
    "Personal engineering portfolio and digital archive of Darshan S, a Mechanical Engineering student. Showcasing parametric CAD design, mechanism synthesis, FEA simulation, automated test fixtures, Python scripting, and AI-assisted workflows.",
  keywords: [
    "Darshan S",
    "Mechanical Engineering",
    "CAD Design",
    "FreeCAD",
    "SolidWorks",
    "GD&T",
    "Finite Element Analysis",
    "Python Automation",
    "Engineering Portfolio",
    "Mechanism Design",
  ],
  authors: [{ name: "Darshan S" }],
  creator: "Darshan S",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://darshan-engineering.vercel.app",
    title: "Darshan S | Mechanical Engineering Portfolio & Archive",
    description:
      "Minimal, monochrome engineering portfolio documenting mechanical CAD design, physical prototyping, and computational automation.",
    siteName: "Darshan S Engineering Archive",
    images: [
      {
        url: "/images/projects/l-bracket-mount/cad-isometric.svg",
        width: 1200,
        height: 630,
        alt: "Darshan S Mechanical Engineering Archive",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Darshan S | Mechanical Engineering Portfolio",
    description:
      "Minimal, monochrome engineering archive documenting CAD design, kinematics, and automation.",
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
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="font-sans antialiased selection:bg-white selection:text-black">
        {children}
      </body>
    </html>
  );
}
