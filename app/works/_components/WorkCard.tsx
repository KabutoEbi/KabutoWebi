import Link from "next/link";
import Arrow from "../../_components/Arrow";
import type { Work } from "../types";
import Technologies from "./Technologies";
import WorkMeta from "./WorkMeta";

export default function WorkCard({ work }: { work: Work }) {
  const href = `/works/${encodeURIComponent(work.id)}`;

  return (
    <article className="work-card" id={work.id}>
      <Link
        href={href}
        aria-haspopup="dialog"
        prefetch={false}
        onNavigate={event => {
          event.preventDefault();
          window.history.pushState(null, "", href);
        }}
      >
        <WorkMeta work={work}><Arrow /></WorkMeta>
        <h2>{work.title}</h2>
        <Technologies items={work.technologies} />
      </Link>
    </article>
  );
}
