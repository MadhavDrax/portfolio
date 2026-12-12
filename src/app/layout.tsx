import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import "./globals.css";

const poppins = localFont({
  src: [
    {
      path: "../../assets/fonts/Poppins-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../assets/fonts/Poppins-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../assets/fonts/Poppins-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../assets/fonts/Poppins-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../assets/fonts/Poppins-ExtraBold.ttf",
      weight: "800",
      style: "normal",
    },
    {
      path: "../../assets/fonts/Poppins-Black.ttf",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-poppins",
  display: "swap",
  preload: true,
  fallback: ["system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  title: "Madhav Ojha | Flutter Developer",
  description:
    "Portfolio of Madhav Ojha — Junior Software Engineer and Flutter Developer building cross-platform mobile and web applications.",
  authors: [{ name: "Madhav Ojha" }],
  keywords: [
    "Madhav Ojha",
    "portfolio",
    "Flutter developer",
    "Android",
    "AI",
    "Firebase",
    "Next.js",
  ],
  icons: {
    icon: "/assets/myimages/IMG_20250704_101450.jpg",
  },
  openGraph: {
    title: "Madhav Ojha | Flutter Developer",
    description:
      "Portfolio of Madhav Ojha — Junior Software Engineer and Flutter Developer.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#2D2E32",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>{children}</body>
    </html>
  );
}
