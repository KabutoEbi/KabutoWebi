import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import newsData from "../data/news.json";
import MatchResults from "./_components/MatchResults";
import TeamPhoto from "./_components/TeamPhoto";

const pageLinks = [
  { href: "/uniforms", title: "ユニフォーム", description: "FC. KabutoEbiのユニフォームを紹介します．" },
  { href: "/players", title: "選手一覧", description: "FC. KabutoEbiの選手を紹介します．" },
  { href: "/academy", title: "下部組織", description: "FC. KabutoEbiの下部組織を紹介します．" },
  { href: "/manager", title: "監督", description: "KabutoEbiのプロフィールを紹介します．" },
];

export default function Home() {
  const directory = path.join(process.cwd(), "public", "images", "team_photo");

  const images = fs
    .readdirSync(directory)
    .filter((file) => /\.(png|jpe?g|webp|avif)$/i.test(file))
    .sort()
    .map((file) => `/images/team_photo/${file}`);

  return (
    <main>
      <TeamPhoto images={images} />

      <div className="mx-auto max-w-6xl space-y-12 px-4 py-9 sm:space-y-16 sm:px-8 sm:py-14">
        <section aria-labelledby="results-title">
          <div className="border-b-2 border-teal-500 pb-3">
            <h1
              className="border-l-4 border-teal-500 pl-3 text-2xl font-black tracking-tight"
              id="results-title"
            >
              試合情報
            </h1>
          </div>
          <MatchResults />
        </section>

        <section aria-labelledby="news-title">
          <div className="border-b-2 border-teal-500 pb-3">
            <h2
              className="border-l-4 border-teal-500 pl-3 text-2xl font-black tracking-tight"
              id="news-title"
            >
              お知らせ
            </h2>
          </div>
          <ul className="mt-4 divide-y divide-teal-100 overflow-hidden rounded-xl border border-teal-200 bg-white px-4 sm:px-5">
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
          <div className="border-b-2 border-teal-500 pb-3">
            <h2
              className="border-l-4 border-teal-500 pl-3 text-2xl font-black tracking-tight"
              id="pages-title"
            >
              各ページ
            </h2>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {pageLinks.map((page) => (
              <Link
                className="flex min-h-28 flex-col gap-2 border-t-4 border-teal-500 bg-white p-5 text-inherit no-underline ring-1 ring-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 sm:min-h-32 sm:gap-3 sm:p-6"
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
