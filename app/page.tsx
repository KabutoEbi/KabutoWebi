import Link from "next/link";
import fs from "node:fs";
import path from "node:path";
import newsData from "../data/news.json";
import MatchResults from "./_components/MatchResults"
import TeamPhoto from "./_components/TeamPhoto";

const pageLinks = [
  {
    href: "/uniforms",
    title: "ユニフォーム",
    description: "FC. KabutoEbiのユニフォームを紹介します．",
  },
  {
    href: "/players",
    title: "選手一覧",
    description: "FC. KabutoEbiの選手を紹介します．",
  },
  {
    href: "/academy",
    title: "下部組織",
    description: "FC. KabutoEbiの下部組織を紹介します．",
  },
  {
    href: "/manager",
    title: "監督",
    description: "KabutoEbiのプロフィールを紹介します．",
  },
];

export default function Home() {
  const directory = path.join(
    process.cwd(),
    "public",
    "images",
    "team_photo"
  );

  const images = fs
    .readdirSync(directory)
    .filter((file) => /\.(png|jpe?g|webp|avif)$/i.test(file))
    .sort()
    .map((file) => `/images/team_photo/${file}`);

  return (
    <main>
      <TeamPhoto images={images} />

      <div className="mx-auto max-w-6xl space-y-16 px-4 py-10 sm:px-8 sm:py-14">
        <section aria-labelledby="results-title">
          <div className="border-b border-slate-200 pb-3">
            <h1 className="text-2xl font-black tracking-tight" id="results-title">
              試合情報
            </h1>
          </div>
          <MatchResults />
        </section>

        <section aria-labelledby="news-title">
          <div className="border-b border-slate-200 pb-3">
            <h2 className="text-2xl font-black tracking-tight" id="news-title">
              お知らせ
            </h2>
          </div>
          <ul className="mt-4 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-5">
            {newsData.news.slice(0, 10).map((item) => (
              <li
                className="grid gap-1 py-4 sm:grid-cols-[7rem_1fr] sm:items-baseline sm:gap-6"
                key={`${item.date}-${item.text}`}
              >
                <time className="text-sm font-medium text-slate-500">
                  {item.date}
                </time>
                <span className="leading-7 text-slate-700">{item.text}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="pages-title">
          <div className="border-b border-slate-200 pb-3">
            <h2 className="text-2xl font-black tracking-tight" id="pages-title">
              各ページ
            </h2>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {pageLinks.map((page) => (
              <Link
                className="flex min-h-32 flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-6 text-inherit no-underline transition hover:border-slate-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-club"
                href={page.href}
                key={page.href}
              >
                <strong className="text-xl font-extrabold">{page.title}</strong>
                <span className="leading-7 text-slate-600">
                  {page.description}
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
