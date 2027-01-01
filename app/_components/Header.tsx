"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type KeyboardEvent, useEffect, useRef, useState } from "react";
import { TbMenu2, TbX } from "react-icons/tb";
import { siteName } from "../site";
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
        <Navigation key={pathname} currentPage={currentPage} />
      </div>
    </header>
  );
}

function Navigation({ currentPage }: { currentPage: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const MenuIcon = isOpen ? TbX : TbMenu2;
  const toggle = useRef<HTMLButtonElement>(null);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape" && isOpen) {
      setIsOpen(false);
      toggle.current?.focus();
    }
  }

  return (
    <div onKeyDown={handleKeyDown}>
      <button
        aria-controls="mobile-menu"
        aria-expanded={isOpen}
        aria-label={isOpen ? "メニューを閉じる" : "メニューを開く"}
        className="mobile-toggle"
        ref={toggle}
        onClick={() => setIsOpen(current => !current)}
        type="button"
      >
        <MenuIcon aria-hidden="true" className="size-7" />
      </button>
      <nav aria-label="メインメニュー" className="site-nav" id="mobile-menu" data-open={isOpen}>
        {navigationItems.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            aria-current={currentPage === href ? "page" : undefined}
            onClick={() => setIsOpen(false)}
          >
            {label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
