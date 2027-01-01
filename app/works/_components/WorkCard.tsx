import Link from "next/link";
import { Fragment } from "react";
import type { Work } from "../types";
import Technologies from "./Technologies";
import { useSpineTitle } from "./useBookLayout";

export default function WorkCard({ work }: { work: Work }) {
  const title = useSpineTitle(work.title);

  return (
    <article className="work-book" id={work.id} data-category={work.category}>
      <Link
        href={work.href}
        draggable={false}
        aria-haspopup="dialog"
        prefetch={false}
        onNavigate={event => {
          event.preventDefault();
          window.history.pushState(null, "", work.href);
        }}
      >
        <h2>
          <span ref={title}>
            {work.title.split(/(?<=_)/).map((part, index) => (
              <Fragment key={index}>{part}<wbr /></Fragment>
            ))}
          </span>
        </h2>
        <Technologies items={work.technologies} />
      </Link>
    </article>
  );
}
