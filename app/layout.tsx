import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import BinaryClock from "./_components/BinaryClock";
import Footer from "./_components/Footer";
import Header from "./_components/Header";
import { siteName, siteDescription } from "./site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://kabutowebi.vercel.app/"),

  title: siteName,
  description: siteDescription,

  openGraph: {
    title: siteName,
    description: siteDescription,
    siteName,
    locale: "ja_JP",
    type: "website",
  },

  twitter: {
    card: "summary",
    title: siteName,
    description: siteDescription,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html className="overscroll-y-none" lang="ja">
      <body className="m-0 flex min-h-screen flex-col overscroll-y-none">
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
        <BinaryClock />
        <Analytics />
      </body>
    </html>
  );
}
