"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteName } from "../site";
import MobileMenu from "./MobileMenu";
import { navigationItems } from "./navigation";

export default function Header() {
  const pathname = usePathname();
  const currentPage = pathname.startsWith("/works/") || ["/unity", "/veryfunny"].includes(pathname)
    ? "/works"
    : pathname;

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link className="brand" href="/">
          <span className="monogram" aria-hidden="true" />
          {siteName}
        </Link>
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
