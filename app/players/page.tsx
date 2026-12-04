import Link from "next/link";
import worksData from "../../data/works.json";

type WorkUrl = {
  label: string;
  url: string;
  isExternal: boolean;
};

type Work = {
  title: string;
  position: string;
  description: string;
  technologies: string[];
  isInDevelopment: boolean;
  urls: WorkUrl[];
};

const standardPositions = ["GK", "DF", "MF", "FW"];
const standardTeams = ["main", "sub"];
const teamLabels: Record<string, string> = { main: "メイン", sub: "サブ" };
const positionBottom: Record<string, number> = { GK: 10, DF: 32, MF: 54, FW: 76 };

function WorkCard({ work }: { work: Work }) {
  const linkClass =
    "inline-block rounded-lg border border-teal-300 bg-teal-50 px-3.5 py-2 text-sm font-semibold text-teal-900 no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600";

  return (
    <details className="group border-l-4 border-teal-500 bg-white p-4 ring-1 ring-slate-200 sm:p-5">
      <summary className="cursor-pointer text-lg font-bold marker:text-teal-600">
        <span className="ml-1 inline-flex w-[calc(100%-2rem)] flex-wrap items-center gap-2 align-middle sm:gap-3">
          <span>{work.title}</span>
          <ul
            className="m-0 hidden list-none flex-wrap gap-2 p-0 text-sm font-normal group-open:flex"
            aria-label="使用技術"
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
  const extraTeams = Object.keys(worksByTeam).filter((team) => !standardTeams.includes(team));
  const teams = [...standardTeams, ...extraTeams];

  return (
    <main className="mx-auto max-w-6xl px-4 py-9 sm:px-8 sm:py-14">
      <h1 className="border-l-4 border-teal-500 pl-3 text-3xl font-black tracking-tight">
        選手一覧
      </h1>
      <section className="mt-8" aria-labelledby="court-title">
        <h2 className="sr-only" id="court-title">
          メイン選手の配置
        </h2>
        <div className="relative mx-auto aspect-video w-full max-w-3xl overflow-hidden border-2 border-white bg-[repeating-linear-gradient(90deg,#257a45_0_12.5%,#2c8550_12.5%_25%)] shadow-[0_0_0_1px_#1b5f35]">
          <span
            className="absolute top-0 left-1/2 aspect-square w-[22%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white"
            aria-hidden="true"
          />
          <span
            className="absolute -bottom-0.5 left-1/2 h-[36%] w-[48%] -translate-x-1/2 border-2 border-white"
            aria-hidden="true"
          />
          <span
            className="absolute -bottom-0.5 left-1/2 h-[16%] w-[22%] -translate-x-1/2 border-2 border-white"
            aria-hidden="true"
          />
          <span
            className="absolute bottom-1/4 left-1/2 size-2 -translate-x-1/2 rounded-full bg-white"
            aria-hidden="true"
          />
          <span
            className="absolute bottom-[36%] left-1/2 box-border h-[7%] w-[16%] -translate-x-1/2 rounded-t-full border-2 border-b-0 border-white"
            aria-hidden="true"
          />
          <span
            className="absolute bottom-[-4%] left-[-2.25%] aspect-square w-[4.5%] rounded-full border-2 border-white"
            aria-hidden="true"
          />
          <span
            className="absolute right-[-2.25%] bottom-[-4%] aspect-square w-[4.5%] rounded-full border-2 border-white"
            aria-hidden="true"
          />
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
                  className="absolute z-10 flex w-max max-w-20 translate-x-[-50%] translate-y-[50%] flex-col items-center sm:max-w-36"
                  key={`${work.position}-${work.title}-${workIndex}`}
                  style={{ left: `${left}%`, bottom: `${bottom}%` }}
                >
                  <span className="relative block">
                    <span
                      className="block size-5 rounded-full border-2 border-teal-950 bg-white sm:size-7"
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
                  <span className="mt-1 block max-w-20 overflow-hidden text-ellipsis whitespace-nowrap text-[0.65rem] font-bold text-white [text-shadow:0_1px_2px_rgb(0_0_0/70%)] sm:max-w-36 sm:text-sm">
                    {work.title}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <section className="mt-12" aria-labelledby="player-list-title">
        <h2 className="sr-only" id="player-list-title">
          チーム別選手一覧
        </h2>
        <div className="mt-5 grid gap-10">
          {teams.map((team) => {
            const teamWorks = worksByTeam[team] ?? [];

            return (
              <section key={team}>
                <h3 className="border-b-2 border-teal-500 pb-3 text-xl font-extrabold">
                  {teamLabels[team] ?? team}
                </h3>
                <div className="mt-5 grid gap-6">
                  {positions.map((position) => {
                    const positionWorks = teamWorks.filter(
                      (work) => (work.position || "未設定") === position,
                    );

                    return (
                      <section
                        className="bg-teal-50/70 p-3 ring-1 ring-teal-100 sm:p-5"
                        key={`${team}-${position}`}
                      >
                        <h4 className="font-black text-teal-600">{position}</h4>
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
