"use client";

import Link from "next/link";
import { useState } from "react";
import { TbMenu2, TbX } from "react-icons/tb";
import { navigationItems } from "./navigation";

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const MenuIcon = isOpen ? TbX : TbMenu2;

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
        <MenuIcon aria-hidden="true" className="size-7" />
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
