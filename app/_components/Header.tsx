import Image from "next/image";
import Link from "next/link";
import { teamNameFont } from "../fonts";
import MobileMenu from "./MobileMenu";
import { navigationItems } from "./navigation";

export default function Header() {
  return (
    <header className="border-b-4 border-teal-950 bg-teal-500 text-white">
      <div className="relative mx-auto max-w-6xl px-4 py-4 sm:px-8 sm:py-5">
        <Link
          className="mx-auto flex w-fit items-center gap-2 text-xl text-white no-underline sm:gap-3 sm:text-4xl"
          href="/"
        >
          <Image
            alt="FC. KabutoEbiのエンブレム"
            className="size-9 object-contain sm:size-14"
            height={48}
            src="/images/emblem.png"
            width={48}
          />
          <span className={`${teamNameFont.className} tracking-wide`}>
            FC. KabutoEbi
          </span>
        </Link>

        <nav
          aria-label="メインメニュー"
          className="mt-4 hidden sm:mx-auto sm:flex sm:w-fit sm:gap-2"
        >
          {navigationItems.map(({ href, label }) => (
            <Link
              className="px-3 py-2.5 text-center text-sm font-bold whitespace-nowrap text-white no-underline focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-5 sm:text-base"
              href={href}
              key={href}
            >
              {label}
            </Link>
          ))}
        </nav>
        <MobileMenu />
      </div>
    </header>
  );
}
