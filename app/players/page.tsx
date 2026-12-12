import worksData from "../../data/works.json";
import PageTitle from "../_components/PageTitle";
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

  return (
    <main className="mx-auto max-w-6xl px-4 py-9 sm:px-8 sm:py-14">
      <PageTitle>選手一覧</PageTitle>
      <FootballPitch works={worksByTeam.main ?? []} />
      <TeamRoster
        positions={positions}
        teamLabels={teamLabels}
        teams={teams}
        worksByTeam={worksByTeam}
      />
    </main>
  );
}
