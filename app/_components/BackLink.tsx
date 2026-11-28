import Link from "next/link";

export default function BackLink() {
  return (
    <Link
      aria-label="選手一覧に戻る"
      className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-slate-300 hover:shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-club"
      href="/players"
    >
      <svg className="size-7" aria-hidden="true" fill="none" viewBox="0 0 24 24">
        <path
          d="M15 18 9 12l6-6"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
      </svg>
    </Link>
  );
}
