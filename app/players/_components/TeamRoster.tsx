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
    <section aria-label="チーム別選手一覧">
      <nav aria-label="チーム選択" className="squad-index">
        {teams.map(team => (
          <a key={team} href={`#squad-${team}`}>{teamLabels[team] ?? team} <span aria-hidden="true">↓</span></a>
        ))}
      </nav>
      {teams.map(team => {
        const works = worksByTeam[team] ?? [];
        const assignedNumbers = new Set(works.map(work => work.shirtNumber));
        let nextReserveNumber = 12;
        const players = works.map((work, index) => {
          if (team !== "sub") return { work, number: index + 1 };
          if (work.shirtNumber !== undefined) return { work, number: work.shirtNumber };
          while (assignedNumbers.has(nextReserveNumber)) nextReserveNumber++;
          return { work, number: nextReserveNumber++ };
        });
        return (
          <section key={team} id={`squad-${team}`} className="squad-section">
            <header className="section-heading">
              <div>
                <p className="section-label">{teamLabels[team] ?? team}</p>
                <h2>{team === "main" ? "FIRST TEAM" : team === "sub" ? "RESERVES" : team}</h2>
              </div>
              <p className="roster-count">{players.length} 選手</p>
            </header>
            {positions.map(position => {
              const line = players.filter(({ work }) => (work.position || "未設定") === position);
              if (!line.length) return null;
              return (
                <section className="roster-line" key={position}>
                  <h3>{position}</h3>
                  <ul>
                    {line.map(({ work, number }) => (
                      <li id={`${team}-player-${number}`} key={number}>
                        <WorkCard work={work} number={number} />
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </section>
        );
      })}
    </section>
  );
}
