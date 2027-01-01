"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import Arrow from "../../_components/Arrow";
import type { Work } from "../types";
import Technologies from "./Technologies";
import VeryFunnyPages from "./VeryFunnyPages";
import WorkMeta from "./WorkMeta";

// Lay out the full description at the actual page width, including Japanese line breaks.
function findPageBreak(column: HTMLElement, description: string) {
  const sample = document.createElement("span");
  sample.style.cssText = "position:absolute; inset:0 0 auto; visibility:hidden";
  sample.textContent = description;
  column.append(sample);

  const lineHeight = parseFloat(getComputedStyle(column).lineHeight);
  const lines = Math.floor((column.clientHeight + 0.5) / lineHeight);
  const range = document.createRange();
  range.selectNodeContents(sample);
  const rects = Array.from(range.getClientRects());
  const overflow = rects.find(rect => rect.top > rects[0].top + (lines - 0.5) * lineHeight);

  // Find the first character on the next line without reflowing partial words.
  let end = description.length;
  if (overflow) {
    const text = sample.firstChild!;
    let start = 0;
    while (start < end) {
      const mid = Math.floor((start + end) / 2);
      range.setStart(text, mid);
      range.setEnd(text, mid + 1);
      if (range.getBoundingClientRect().top >= overflow.top) end = mid;
      else start = mid + 1;
    }
  }
  sample.remove();
  return end;
}

type Props = { work: Work; modal?: boolean };

export default function WorkDetail({ work, modal = false }: Props) {
  const overview = <WorkOverview work={work} modal={modal} />;

  return (
    <article className="work-body" data-category={work.category}>
      {work.id === "veryfunny" ? (
        <VeryFunnyPages title={work.title} modal={modal}>{overview}</VeryFunnyPages>
      ) : (
        overview
      )}
    </article>
  );
}

function WorkOverview({ work, modal }: Props) {
  const Title = modal ? "h2" : "h1";
  const Heading = modal ? "h3" : "h2";

  const paragraph = useRef<HTMLParagraphElement>(null);
  const [split, setSplit] = useState(work.description.length);

  useLayoutEffect(() => {
    const left = paragraph.current!;
    const observer = new ResizeObserver(() => {
      if (left.clientWidth) setSplit(findPageBreak(left, work.description));
    });
    observer.observe(left);
    return () => observer.disconnect();
  }, [work.description]);

  return (
    <>
      <div className="book-page">
        <WorkMeta work={work} />
        <Title className="work-title" id="work-title">{work.title}</Title>
        {work.image && (
          <img className="work-image" src={work.image} alt={`${work.title}の画像`} />
        )}
        <p className="work-description" ref={paragraph}>{work.description.slice(0, split)}</p>
      </div>
      <div className="book-page">
        {split < work.description.length && (
          <p className="work-description">{work.description.slice(split)}</p>
        )}
        {work.technologies.length > 0 && (
          <section>
            <Heading>使用技術</Heading>
            <Technologies items={work.technologies} showNames />
          </section>
        )}
        {work.urls.length > 0 && (
          <section>
            <Heading>関連リンク</Heading>
            <div className="work-links">
              {work.urls.map(link => (
                <div key={link.url}>
                  {link.isExternal ? (
                    <a href={link.url} rel="noopener noreferrer" target="_blank">
                      {link.label || "リンク"} <Arrow />
                    </a>
                  ) : (
                    <Link href={link.url}>{link.label || "ページへ"} <Arrow /></Link>
                  )}
                  {link.note && <small>{link.note}</small>}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
