import Link from "next/link";
import Image from "next/image";
import MobileMenu from "./MobileMenu";

export default function Header() {
  return (
    <header className="border-b-4 border-teal-950 bg-teal-500 text-white">
      <div className="relative mx-auto max-w-6xl px-4 py-4 sm:px-8 sm:py-5">
        <Link
          className="mx-auto flex w-fit items-center gap-2 text-xl font-black tracking-tight text-white no-underline sm:gap-3 sm:text-4xl"
          href="/"
        >
          <Image
            src="/images/emblem.png"
            alt="FC. KabutoEbiのエンブレム"
            width={48}
            height={48}
            className="size-9 object-contain sm:size-14"
          />
          <span>FC. KabutoEbi</span>
        </Link>

        <nav
          className="mt-4 hidden sm:mx-auto sm:flex sm:w-fit sm:gap-2"
          aria-label="メインメニュー"
        >
        {[
          ["/uniforms", "ユニフォーム"],
          ["/players", "選手一覧"],
          ["/academy", "下部組織"],
          ["/manager", "監督"],
        ].map(([href, label]) => (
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
