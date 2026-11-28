import type { Metadata } from "next";
import type { ReactNode } from "react";
import Header from "./_components/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: "KabutoWebi",
  description: "KabutoEbiのポートフォリオサイトです．",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="ja">
      <body className="min-h-screen bg-slate-50 font-sans text-slate-900 antialiased">
        <Header />
        {children}
      </body>
    </html>
  );
}
