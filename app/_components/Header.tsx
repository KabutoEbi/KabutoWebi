"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { siteName } from "../site";
import MobileMenu from "./MobileMenu";
import { navigationItems } from "./navigation";

export default function Header() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/") return;

    // Older bookmarks linked to sections of the home page.
    function openSection() {
      if (location.hash === "#links" || location.hash === "#clothes") {
        location.replace("/" + location.hash.slice(1));
      }
    }
    openSection();
    window.addEventListener("hashchange", openSection);
    return () => window.removeEventListener("hashchange", openSection);
  }, [pathname]);

  const currentPage = pathname.startsWith("/works/") || ["/unity", "/veryfunny"].includes(pathname)
    ? "/works"
    : pathname;

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link className="brand" href="/">{siteName}</Link>
        <nav aria-label="メインメニュー" className="desktop-nav">
          {navigationItems.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={currentPage === href ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
        <MobileMenu key={pathname} />
      </div>
    </header>
  );
}
