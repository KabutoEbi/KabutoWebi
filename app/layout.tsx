import type { Metadata } from "next";
import type { ReactNode } from "react";
import Header from "./_components/Header";
import Footer from "./_components/Footer";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const title = "KabutoWebi";
const description = "KabutoEbiのポートフォリオサイトです．";
const ogpImage = "/images/ogp.png";

export const metadata: Metadata = {
  metadataBase: new URL("https://kabutowebi.vercel.app/"),

  title,
  description,

  icons: {
    icon: "/images/favicon.ico",
  },

  openGraph: {
    title,
    description,
    siteName: title,
    locale: "ja_JP",
    type: "website",
    images: [
      {
        url: ogpImage,
        width: 1200,
        height: 630,
        alt: title,
      },
    ],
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
    <html lang="ja">
      <body className="flex min-h-screen flex-col">
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}