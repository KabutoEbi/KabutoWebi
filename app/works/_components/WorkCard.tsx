import Link from "next/link";
import { Fragment, useLayoutEffect, useRef } from "react";
import type { Work } from "../types";
import Technologies from "./Technologies";

export default function WorkCard({ work }: { work: Work }) {
  const href = `/works/${encodeURIComponent(work.id)}`;
  const title = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const heading = title.current!;
    // Measure the rendered text since Japanese and Latin glyphs occupy different lengths.
    const observer = new ResizeObserver(() => {
      heading.style.removeProperty("font-size");
      let size = parseFloat(getComputedStyle(heading).fontSize);
      while (size > 1 && (heading.scrollWidth > heading.clientWidth || heading.scrollHeight > heading.clientHeight)) {
        size -= .5;
        heading.style.fontSize = `${size}px`;
      }
    });
    observer.observe(heading);
    return () => observer.disconnect();
  }, [work.title]);

  return (
    <article className="work-book" id={work.id} data-category={work.category}>
      <Link
        href={href}
        draggable={false}
        aria-haspopup="dialog"
        prefetch={false}
        onNavigate={event => {
          event.preventDefault();
          window.history.pushState(null, "", href);
        }}
      >
        <h2 ref={title}>
          {work.title.split(/(?<=_)/).map((part, index) => (
            <Fragment key={index}>{part}<wbr /></Fragment>
          ))}
        </h2>
        <Technologies items={work.technologies} />
      </Link>
    </article>
  );
}
