import Image from "next/image";
import Link from "next/link";
import Arrow from "../../_components/Arrow";
import type { Work } from "../types";
import Technologies from "./Technologies";
import WorkMeta from "./WorkMeta";

export default function WorkDetail({ work, modal = false }: { work: Work; modal?: boolean }) {
  const Title = modal ? "h2" : "h1";
  const Heading = modal ? "h3" : "h2";

  return (
    <article className="work-body">
      <WorkMeta work={work} />
      <Title className="work-title" id="work-title">{work.title}</Title>
      {work.image && (
        <div className="work-image">
          <Image
            src={work.image}
            alt={`${work.title}の画像`}
            fill
            sizes="(max-width: 960px) 86vw, 800px"
          />
        </div>
      )}
      <p className="work-description">{work.description}</p>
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
            {work.urls.map(link =>
              link.isExternal ? (
                <a key={link.url} href={link.url} rel="noopener noreferrer" target="_blank">
                  {link.label || "リンク"} <Arrow />
                </a>
              ) : (
                <Link key={link.url} href={link.url}>{link.label || "ページへ"} <Arrow /></Link>
              )
            )}
          </div>
        </section>
      )}
    </article>
  );
}
