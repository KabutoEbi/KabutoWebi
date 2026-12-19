import Link from "next/link";
import type { Work } from "../types";
import WorkCategoryIcon from "./WorkCategoryIcon";

const linkClassName =
  "inline-block border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold hover:bg-navy-100 no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-600";

export default function WorkCard({ work, number }: { work: Work; number: number }) {
  return (
    <details className="player-card">
      <summary>
        <span className="player-number">{String(number).padStart(2, "0")}</span>
        <strong>{work.title}</strong>
        <WorkCategoryIcon category={work.category} />
        <svg className="player-toggle" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M5 12h14" />
          <path className="player-toggle-vertical" d="M12 5v14" />
        </svg>
      </summary>
      <div className="player-notes">
        <ul className="mb-3 flex flex-wrap gap-2 text-xs" aria-label="使用技術">
          {work.technologies.map(technology => <li key={technology} className="bg-slate-100 px-2 py-1">{technology}</li>)}
        </ul>
        {work.isInDevelopment && <p className="mb-2 text-xs font-bold text-red-700">開発中</p>}
        <p className="leading-7 text-slate-600">{work.description}</p>
        {work.urls.length > 0 && (
          <ul
            aria-label="関連リンク"
            className="mt-4 flex list-none flex-wrap gap-3 p-0"
          >
            {work.urls.map((link) => (
              <li key={`${link.label}-${link.url}`}>
                {link.isExternal ? (
                  <a
                    className={linkClassName}
                    href={link.url}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {link.label || "リンク"}
                  </a>
                ) : (
                  <Link className={linkClassName} href={link.url}>
                    {link.label || "ページへ"}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </details>
  );
}
