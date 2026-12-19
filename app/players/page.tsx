import worksData from "../../data/works.json";
import "./squad.css";
import FootballPitch from "./_components/FootballPitch";
import TeamRoster from "./_components/TeamRoster";
import type { WorksByTeam } from "./types";

const standardPositions = ["GK", "DF", "MF", "FW"] as const;
const standardTeams = ["main", "sub"] as const;
const teamLabels: Readonly<Record<string, string>> = {
  main: "メイン",
  sub: "サブ",
};

function getRosterOrder(worksByTeam: WorksByTeam) {
  const works = Object.values(worksByTeam).flat();
  const extraPositions = [
    ...new Set(
      works
        .map((work) => work.position || "未設定")
        .filter(
          (position) =>
            !standardPositions.some(
              (standardPosition) => standardPosition === position,
            ),
        ),
    ),
  ];
  const extraTeams = Object.keys(worksByTeam).filter(
    (team) => !standardTeams.some((standardTeam) => standardTeam === team),
  );

  return {
    positions: [...standardPositions, ...extraPositions],
    teams: [...standardTeams, ...extraTeams],
  };
}

export default function PlayersPage() {
  const worksByTeam = worksData.works as WorksByTeam;
  const { positions, teams } = getRosterOrder(worksByTeam);

  const starters = worksByTeam.main ?? [];
  const formation = ["DF", "MF", "FW"].map(
    (position) => starters.filter((work) => work.position === position).length,
  ).join("–");

  return (
    <main>
      <header className="club-hero">
        <div className="jersey" aria-hidden="true" />
        <div className="club-wrap squad-cover">
          <div>
            <p className="section-label text-white">選手一覧</p>
            <h1 className="club-headline">THE<br />SQUAD<span>.</span></h1>
            <dl className="formation-stat">
              <dt>FORMATION</dt>
              <dd>{formation}</dd>
            </dl>
          </div>
          <FootballPitch works={starters} />
        </div>
      </header>
      <div className="club-wrap py-10 sm:py-16">
        <TeamRoster
          positions={positions}
          teamLabels={teamLabels}
          teams={teams}
          worksByTeam={worksByTeam}
        />
      </div>
    </main>
  );
}
