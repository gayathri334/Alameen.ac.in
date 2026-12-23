import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AEC | Erode's Premier Autonomous Engineering College",
  description:
    "Al-Ameen Engineering College (AEC), Erode — NAAC 'A' Grade Autonomous Institution affiliated to Anna University, Chennai and approved by AICTE. Offering B.E., B.Tech, M.E., & MBA programs.",
  keywords: [
    "Al-Ameen Engineering College",
    "AEC Erode",
    "Autonomous Engineering College",
    "TNEA 2652",
    "Anna University Erode",
  ],
  icons: {
    icon: [
      { url: "/images/logo-seal.png", type: "image/png" },
      { url: "/favicon.ico" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    shortcut: ["/images/logo-seal.png"],
    apple: [{ url: "/images/logo-seal.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 selection:bg-sky-500 selection:text-white font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
