import Image from "next/image";
import linksData from "../../data/links.json";
import BackToStreetButton from "../_components/BackToStreetButton";

export default function LinksPage() {
  return (
    <main className="scene door">
      <Image src="/background/bg-door.png" alt="" width={900} height={1600} unoptimized loading="eager" />
      <section className="door-notice">
        <p>誠に勝手ながら、本日</p>
        <h1>臨時休業</h1>
        <p>とさせていただきます。</p>

        <h2>お問い合わせ先</h2>
        <ul>
          {linksData.links.map(link => (
            <li key={link.name}>
              <a href={link.url} target="_blank" rel="noopener noreferrer">
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      </section>
      <BackToStreetButton className="door-back" />
    </main>
  );
}
