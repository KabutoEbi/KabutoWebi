import Link from "next/link";

export default function BackLink() {
  return (
    <Link
      aria-label="制作物一覧に戻る"
      className="back-link"
      href="/works"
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
