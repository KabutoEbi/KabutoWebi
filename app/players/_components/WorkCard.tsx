import Link from "next/link";
import type { Work } from "../types";
import WorkCategoryIcon from "./WorkCategoryIcon";

const linkClassName =
  "inline-block rounded-lg border border-teal-300 bg-teal-50 px-3.5 py-2 text-sm font-semibold text-teal-900 no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600";

export default function WorkCard({ work }: { work: Work }) {
  return (
    <details className="group border-l-4 border-teal-500 bg-white p-4 ring-1 ring-slate-200 sm:p-5">
      <summary className="cursor-pointer list-none text-lg font-bold [&::-webkit-details-marker]:hidden">
        <span className="inline-flex w-full flex-wrap items-center gap-2 align-middle sm:gap-3">
          <span className="inline-flex items-center gap-2">
            <WorkCategoryIcon category={work.category} />
            <span>{work.title}</span>
          </span>
          <ul
            aria-label="使用技術"
            className="m-0 hidden list-none flex-wrap gap-2 p-0 text-sm font-normal group-open:flex"
          >
            {work.technologies.map((technology) => (
              <li
                className="rounded-md bg-teal-50 px-2.5 py-1 text-teal-800"
                key={technology}
              >
                {technology}
              </li>
            ))}
          </ul>
          {work.isInDevelopment && (
            <span className="ml-auto hidden shrink-0 rounded-full border border-red-300 bg-red-50 px-2.5 py-1 text-sm font-semibold text-red-700 group-open:inline-block">
              開発中
            </span>
          )}
        </span>
      </summary>

      <div className="mt-4 border-t border-teal-100 pt-4">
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
