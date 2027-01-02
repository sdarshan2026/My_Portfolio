import type { Metadata } from "next";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://darshan-engineering.vercel.app"),
  title: "Darshan S | Mechanical Engineering",
  description:
    "Mechanical Engineering student at SNS College of Technology, interested in manufacturing engineering, CAD and the mechanical systems behind semiconductor production.",
  keywords: [
    "Darshan S",
    "Mechanical Engineering",
    "Manufacturing Engineering",
    "Semiconductor Manufacturing",
    "FreeCAD",
    "SolidWorks",
    "Engineering Drawings",
  ],
  authors: [{ name: "Darshan S" }],
  creator: "Darshan S",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://darshan-engineering.vercel.app",
    title: "Darshan S | Mechanical Engineering",
    description:
      "A first-year Mechanical Engineering student building skills in CAD, engineering graphics and manufacturing.",
    siteName: "Darshan S",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
