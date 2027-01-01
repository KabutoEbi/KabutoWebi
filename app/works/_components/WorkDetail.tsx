"use client";

import Link from "next/link";
import Arrow from "../../_components/Arrow";
import ExternalLink from "../../_components/ExternalLink";
import type { Work } from "../types";
import Technologies from "./Technologies";
import VeryFunnyPages from "./VeryFunnyPages";
import WorkMeta from "./WorkMeta";
import { usePageBreak } from "./useBookLayout";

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

  const { paragraph, split } = usePageBreak(work.description);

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
                    <ExternalLink href={link.url}>
                      {link.label || "リンク"} <Arrow />
                    </ExternalLink>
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
