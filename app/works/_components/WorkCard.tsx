import Link from "next/link";
import { Fragment, useLayoutEffect, useRef } from "react";
import type { Work } from "../types";
import Technologies from "./Technologies";

export default function WorkCard({ work }: { work: Work }) {
  const href = `/works/${encodeURIComponent(work.id)}`;
  const title = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const text = title.current!;
    const range = document.createRange();
    range.selectNodeContents(text);

    // Measure the glyphs against the fixed slot, including overflow above vertical text.
    function fitTitle() {
      text.style.removeProperty("font-size");
      const slot = text.getBoundingClientRect();
      if (!slot.width || !slot.height) return;
      let size = parseFloat(getComputedStyle(text).fontSize);
      while (size > 1) {
        const bounds = range.getBoundingClientRect();
        if (bounds.top >= slot.top && bounds.bottom <= slot.bottom && text.scrollWidth <= text.clientWidth) break;
        size -= 0.5;
        text.style.fontSize = `${size}px`;
      }
    }

    const observer = new ResizeObserver(fitTitle);
    observer.observe(text);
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
