import Link from "next/link";
import worksData from "../../data/works.json";

type Work = {
  title: string;
  position: string;
  description: string;
  technologies: string[];
  isInDevelopment: boolean;
  urls: WorkUrl[];
};

type WorkUrl = {
  label: string;
  url: string;
  isExternal: boolean;
};

const standardPositions = ["GK", "DF", "MF", "FW"];
const standardTeams = ["main", "sub"];
const teamLabels: Record<string, string> = {
  main: "メイン",
  sub: "サブ",
};
const positionBottom: Record<string, number> = {
  GK: 10,
  DF: 32,
  MF: 54,
  FW: 76,
};

function WorkCard({ work }: { work: Work }) {
  const linkClass =
    "inline-block rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-semibold text-inherit no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-club";

  return (
    <details className="group rounded-xl border border-slate-200 bg-white p-5 open:border-slate-300">
      <summary className="cursor-pointer text-lg font-bold marker:text-club">
        <span className="ml-1 inline-flex w-[calc(100%-2rem)] flex-wrap items-center gap-3 align-middle">
          <span>{work.title}</span>
          <ul
            className="m-0 hidden list-none flex-wrap gap-2 p-0 text-sm font-normal group-open:flex"
            aria-label="使用技術"
          >
            {work.technologies.map((technology) => (
              <li
                className="rounded-md bg-slate-100 px-2.5 py-1 text-slate-600"
                key={technology}
              >
                {technology}
              </li>
            ))}
          </ul>
          {work.isInDevelopment && (
            <span className="ml-auto hidden shrink-0 rounded-full border border-slate-300 px-2.5 py-1 text-sm font-semibold text-slate-600 group-open:inline-block">
              開発中
            </span>
          )}
        </span>
      </summary>
      <div className="mt-4 border-t border-slate-100 pt-4">
        <p className="leading-7 text-slate-600">{work.description}</p>
        {work.urls.length > 0 && (
          <ul
            className="mt-4 flex list-none flex-wrap gap-3 p-0"
            aria-label="関連リンク"
          >
            {work.urls.map((link) => (
              <li key={`${link.label}-${link.url}`}>
                {link.isExternal ? (
                  <a
                    className={linkClass}
                    href={link.url}
                    rel="noreferrer"
                    target="_blank"
                  >
                    {link.label || "リンク"}
                  </a>
                ) : (
                  <Link className={linkClass} href={link.url}>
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

export default function PlayersPage() {
  const worksByTeam = worksData.works as Record<string, Work[]>;
  const works = Object.values(worksByTeam).flat();
  const mainWorks = worksByTeam.main ?? [];
  const extraPositions = [
    ...new Set(
      works
        .map((work) => work.position || "未設定")
        .filter((position) => !standardPositions.includes(position)),
    ),
  ];
  const positions = [...standardPositions, ...extraPositions];
  const extraTeams = [
    ...Object.keys(worksByTeam).filter(
      (team) => !standardTeams.includes(team),
    ),
  ];
  const teams = [...standardTeams, ...extraTeams];

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-8 sm:py-14">
      <h1 className="text-3xl font-black tracking-tight">選手一覧</h1>
      <section className="mt-8" aria-labelledby="court-title">
        <div className="half-court relative mx-auto aspect-video w-full max-w-3xl overflow-hidden border-2 border-white shadow-[0_0_0_1px_#1b5f35]">
          <span className="center-circle" aria-hidden="true" />
          <span className="penalty-area" aria-hidden="true" />
          <span className="goal-area" aria-hidden="true" />
          <span className="penalty-spot" aria-hidden="true" />
          <span className="penalty-arc" aria-hidden="true" />
          <span className="corner-arc corner-arc-left" aria-hidden="true" />
          <span className="corner-arc corner-arc-right" aria-hidden="true" />
          <ul className="m-0 list-none p-0" aria-label="メイン選手の配置">
            {mainWorks.map((work, workIndex) => {
              const position = work.position.toUpperCase();
              const samePositionWorks = mainWorks.filter(
                (candidate) => candidate.position.toUpperCase() === position,
              );
              const positionIndex = samePositionWorks.indexOf(work);
              const left =
                ((positionIndex + 1) / (samePositionWorks.length + 1)) * 100;
              const bottom = positionBottom[position] ?? 50;

              return (
                <li
                  className="absolute z-10 flex w-max max-w-36 translate-x-[-50%] translate-y-[50%] flex-col items-center"
                  key={`${work.position}-${work.title}-${workIndex}`}
                  style={{ left: `${left}%`, bottom: `${bottom}%` }}
                >
                  <span className="relative block">
                    <span
                      className="block size-7 rounded-full border-2 border-slate-800 bg-white shadow-md"
                      aria-hidden="true"
                    />
                    {work.isInDevelopment && (
                      <>
                        <span
                          className="absolute -right-1 -bottom-1 h-3 w-2 rounded-[1px] border border-white bg-red-600"
                          aria-hidden="true"
                        />
                        <span className="sr-only">開発中</span>
                      </>
                    )}
                  </span>
                  <span className="mt-1 block max-w-36 overflow-hidden text-ellipsis whitespace-nowrap text-sm font-bold text-white [text-shadow:0_1px_2px_rgb(0_0_0/70%)]">
                    {work.title}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <section className="mt-12" aria-labelledby="player-list-title">
        <h2 className="text-2xl font-black" id="player-list-title">
          選手一覧
        </h2>
        <div className="mt-5 grid gap-10">
          {teams.map((team) => {
            const teamWorks = worksByTeam[team] ?? [];

            return (
              <section key={team}>
                <h3 className="border-b border-slate-200 pb-3 text-xl font-extrabold">
                  {teamLabels[team] ?? team}
                </h3>
                <div className="mt-5 grid gap-6">
                  {positions.map((position) => {
                    const positionWorks = teamWorks.filter(
                      (work) => (work.position || "未設定") === position,
                    );

                    return (
                      <section
                        className="rounded-2xl bg-slate-100/70 p-4 sm:p-5"
                        key={`${team}-${position}`}
                      >
                        <h4 className="font-black text-club">{position}</h4>
                        {positionWorks.length === 0 ? (
                          <ul className="mt-3 pl-6 text-slate-500">
                            <li>-</li>
                            <li>-</li>
                          </ul>
                        ) : (
                          <ul className="mt-3 grid list-none gap-3 p-0">
                            {positionWorks.map((work) => (
                              <li
                                key={`${team}-${work.position}-${work.title}`}
                              >
                                <WorkCard work={work} />
                              </li>
                            ))}
                          </ul>
                        )}
                      </section>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </section>
    </main>
  );
}
