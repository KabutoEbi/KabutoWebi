import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white/95 px-4 py-5 text-center shadow-sm backdrop-blur">
      <Link
        className="inline-block text-3xl font-black tracking-tight text-slate-950 no-underline sm:text-4xl"
        href="/"
      >
        FC. KabutoEbi
      </Link>
      <nav
        className="mt-4 flex flex-wrap justify-center gap-1 sm:gap-2"
        aria-label="メインメニュー"
      >
        {[
          ["/uniforms", "ユニフォーム"],
          ["/players", "選手一覧"],
          ["/academy", "下部組織"],
          ["/manager", "監督"],
        ].map(([href, label]) => (
          <Link
            className="rounded-full px-3 py-2 text-sm font-semibold text-slate-600 no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-club sm:px-4 sm:text-base"
            href={href}
            key={href}
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
