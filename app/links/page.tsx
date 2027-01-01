import SceneImage from "../_components/SceneImage";
import ExternalLink from "../_components/ExternalLink";
import linksData from "../../data/links.json";
import BackToStreetButton from "../_components/BackToStreetButton";
import "./door.css";

export default function LinksPage() {
  return (
    <main className="scene door">
      <SceneImage src="/background/bg-door.png" />
      <section className="door-notice">
        <p>誠に勝手ながら、本日</p>
        <h1>臨時休業</h1>
        <p>とさせていただきます。</p>

        <h2>お問い合わせ先</h2>
        <ul>
          {linksData.links.map(link => (
            <li key={link.name}>
              <ExternalLink href={link.url}>
                {link.name}
              </ExternalLink>
            </li>
          ))}
        </ul>
      </section>
      <BackToStreetButton className="door-back" />
    </main>
  );
}
