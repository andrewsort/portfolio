import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Andrew Berg | Senior Software Engineer",
  description:
    "Experienced senior software engineer with 10 years of expertise in generative AI, full-stack development, and team leadership.",
  keywords: [
    "Andrew Berg",
    "Software Engineer",
    "Full Stack Developer",
    "AI Engineer",
    "React",
    "Next.js",
    "Python",
  ],
  openGraph: {
    title: "Andrew Berg | Senior Software Engineer",
    description:
      "10+ years building cutting-edge software. Specializing in generative AI and full-stack development.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
