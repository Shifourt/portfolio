import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["500", "600", "700"],
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Shifat Hossain — Frontend Developer",
  description:
    "Frontend developer from Bangladesh building fast, smooth web apps with React, TypeScript and Tailwind. Open to remote frontend roles.",
  metadataBase: new URL("https://shifathossain.vercel.app"),
  openGraph: {
    title: "Shifat Hossain — Frontend Developer",
    description:
      "Frontend developer from Bangladesh building fast, smooth web apps with React, TypeScript and Tailwind.",
    url: "https://shifathossain.vercel.app",
    siteName: "Shifat Hossain",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Shifat Hossain — Frontend Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shifat Hossain — Frontend Developer",
    description:
      "Frontend developer from Bangladesh building fast, smooth web apps with React, TypeScript and Tailwind.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="bg-ink font-body text-paper antialiased">
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
