import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Footer from "./_components/Footer";
import Header from "./_components/Header";
import "./globals.css";

const title = "KabutoWebi";
const description = "KabutoEbiのポートフォリオサイトです．";
const ogpImage = "/images/ogp.png";

export const metadata: Metadata = {
  metadataBase: new URL("https://kabutowebi.vercel.app/"),

  title,
  description,

  icons: { icon: "/images/favicon.ico" },

  openGraph: {
    title,
    description,
    siteName: title,
    locale: "ja_JP",
    type: "website",
    images: [{ url: ogpImage, width: 1200, height: 630, alt: title }],
  },

  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogpImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html className="bg-teal-500 overscroll-y-none" lang="ja">
      <body className="m-0 flex min-h-screen flex-col bg-slate-50 text-slate-900 overscroll-y-none">
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
