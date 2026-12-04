import type { WorksByTeam } from "../types";
import WorkCard from "./WorkCard";

type Props = {
  positions: readonly string[];
  teamLabels: Readonly<Record<string, string>>;
  teams: readonly string[];
  worksByTeam: WorksByTeam;
};

export default function TeamRoster({
  positions,
  teamLabels,
  teams,
  worksByTeam,
}: Props) {
  return (
    <section aria-labelledby="player-list-title" className="mt-12">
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
                            <li key={`${team}-${work.position}-${work.title}`}>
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
  );
}
