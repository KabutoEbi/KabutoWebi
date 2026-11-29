"use client";

import Link from "next/link";
import { useState } from "react";

const menuItems = [
  ["/uniforms", "ユニフォーム"],
  ["/players", "選手一覧"],
  ["/academy", "下部組織"],
  ["/manager", "監督"],
];

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="sm:hidden">
      <button
        aria-controls="mobile-menu"
        aria-expanded={isOpen}
        aria-label={isOpen ? "メニューを閉じる" : "メニューを開く"}
        className="absolute top-3 left-4 grid size-10 place-items-center text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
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
          className="mt-4 grid gap-1"
          id="mobile-menu"
        >
          {menuItems.map(([href, label]) => (
            <Link
              className="px-3 py-2.5 text-center text-base font-bold text-white no-underline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white"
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
