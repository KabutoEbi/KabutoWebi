import Image from "next/image";
import Link from "next/link";
import linksData from "../data/links.json";
import iconImage from "../public/images/icon.png";
import Arrow from "./_components/Arrow";
import { siteName, siteDescription } from "./site";

export default function Home() {
  const github = linksData.links.find(link => link.name === "GitHub");
  const store = linksData.links.find(link => link.name === "SUZURI");

  return (
    <main className="wrap home">
      <section className="hero">
        <div className="hero-copy">
          <h1>{siteName}</h1>
          <p>{siteDescription}</p>
          <div className="hero-actions">
            <Link className="works-button" href="/works">製作物を見る <Arrow /></Link>
            {github && (
              <a href={github.url} rel="noopener noreferrer" target="_blank">
                GitHubを見る <Arrow />
              </a>
            )}
          </div>
        </div>
        <Image
          className="hero-icon"
          src={iconImage}
          alt=""
          sizes="(max-width: 700px) 26vw, (max-width: 1286px) 28vw, 360px"
          preload
        />
      </section>
      <section className="social" id="links">
        <h2>Links</h2>
        <ul>
          {linksData.links.map(link => (
            <li key={link.name}>
              <a href={link.url} rel="noopener noreferrer" target="_blank">
                <Image alt="" className="social-icon" src={link.icon} width={28} height={28} />
                {link.name}
                <Arrow />
              </a>
            </li>
          ))}
        </ul>
      </section>
      <section className="clothes" id="clothes">
        <header className="clothes-heading">
          <h2>Clothes</h2>
          {store && (
            <a href={store.url} target="_blank" rel="noopener noreferrer">
              SUZURIで見る <Arrow />
            </a>
          )}
        </header>
        <div className="products">
          <iframe height="162" width="375" src="https://suzuri.jp/KabutoEbi/18652970/t-shirt/s/white/embed"></iframe>
          <iframe height="162" width="375" src="https://suzuri.jp/KabutoEbi/18653084/t-shirt/s/white/embed"></iframe>
          <iframe height="162" width="375" src="https://suzuri.jp/KabutoEbi/20253981/t-shirt/s/white/embed"></iframe>
          <iframe height="162" width="375" src="https://suzuri.jp/KabutoEbi/18652970/hoodie/s/white/embed"></iframe>
          <iframe height="162" width="375" src="https://suzuri.jp/KabutoEbi/18653084/hoodie/s/white/embed"></iframe>
        </div>
      </section>
    </main>
  );
}
