import type { Metadata } from "next";
import type { ReactNode } from "react";
import Header from "./_components/Header";
import Footer from "./_components/Footer";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next"

export const metadata: Metadata = {
  title: "KabutoWebi",
  description: "KabutoEbiのポートフォリオサイトです．",
  icons: {
    icon: "/images/favicon.ico",
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <>
      <html lang="ja">
        <body className="min-h-screen bg-slate-50 font-sans text-slate-900 antialiased">
          <Header />
          {children}
          <Footer />
        </body>
      </html>
      <Analytics />
    </>
  );
}
