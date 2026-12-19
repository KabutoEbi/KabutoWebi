import type { Work } from "../types";

function PitchMarkings() {
  // One drawing unit represents one metre, with a two-metre margin for the goals.
  return (
    <svg aria-hidden="true" className="pitch-markings" viewBox="-2 -2 109 72" fill="none" stroke="currentColor" strokeWidth=".25">
      <rect width="105" height="68" />
      <path d="M52.5 0v68" />
      <circle cx="52.5" cy="34" r="9.15" />
      <circle cx="52.5" cy="34" r=".35" fill="currentColor" />
      {["translate(0 0)", "translate(105 0) scale(-1 1)"].map(transform => (
        <g key={transform} transform={transform}>
          <path d="M0 13.84h16.5v40.32H0 M0 24.84h5.5v18.32H0" />
          <path d="M0 30.34h-1.6v7.32H0" />
          <circle cx="11" cy="34" r=".35" fill="currentColor" />
          <path d="M16.5 26.69a9.15 9.15 0 0 1 0 14.62" />
          <path d="M1 0a1 1 0 0 1-1 1 M0 67a1 1 0 0 1 1 1" />
        </g>
      ))}
    </svg>
  );
}

export default function FootballPitch({ works }: { works: readonly Work[] }) {
  const players = works.map((work, index) => ({ work, number: index + 1 }));
  const positions = [...new Set(["GK", "DF", "MF", "FW", ...works.map(work => work.position)])];

  return (
    <section className="tactics-board" aria-label="メイン選手の配置">
      <PitchMarkings />
      <div className="pitch-formation">
        {positions.map(position => {
          const line = players.filter(({ work }) => work.position === position);
          if (!line.length) return null;
          return (
            <ul className="pitch-line" key={position} aria-label={position}>
              {line.map(({ work, number }) => (
                <li key={number} title={work.title}>
                  <span className="pitch-uniform">
                    <span className={position === "GK" ? "shirt keeper" : "shirt"}>{number}</span>
                    {work.isInDevelopment && <span className="pitch-status"><span className="sr-only">開発中</span></span>}
                  </span>
                  <span className="pitch-name">{work.title}</span>
                </li>
              ))}
            </ul>
          );
        })}
      </div>
    </section>
  );
}
