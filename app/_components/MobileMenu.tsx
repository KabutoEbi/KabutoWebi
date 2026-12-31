"use client";

import Link from "next/link";
import { useState } from "react";
import { navigationItems } from "./navigation";

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="md:hidden" onKeyDown={event => {
      if (event.key === "Escape") setIsOpen(false);
    }}>
      <button
        aria-controls="mobile-menu"
        aria-expanded={isOpen}
        aria-label={isOpen ? "メニューを閉じる" : "メニューを開く"}
        className="mobile-toggle"
        onClick={() => setIsOpen((current) => !current)}
        type="button"
      >
        <svg aria-hidden="true" className="size-7" fill="none" viewBox="0 0 24 24">
          {isOpen ? (
            <path
              d="M6 6l12 12M18 6 6 18"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="2"
            />
          ) : (
            <path
              d="M4 7h16M4 12h16M4 17h16"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="2"
            />
          )}
        </svg>
      </button>

      {isOpen && (
        <nav
          aria-label="スマートフォン用メニュー"
          className="mobile-nav"
          id="mobile-menu"
        >
          {navigationItems.map(({ href, label }) => (
            <Link
              className="mobile-link"
              href={href}
              key={href}
              onClick={() => setIsOpen(false)}
            >
              {label}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
