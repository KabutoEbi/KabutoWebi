import Link from "next/link";
import newsData from "../data/news.json";
import MatchResults from "./_components/MatchResults";
import TeamHero from "./_components/TeamHero";
import { navigationItems } from "./_components/navigation";

export default function Home() {
  return (
    <main>
      <TeamHero />
      <div className="club-wrap home-content">
        <MatchResults />
        <section>
          <div className="section-heading"><div><p className="section-label">クラブニュース</p><h2>CLUB NEWS</h2></div></div>
          <ul className="news-list">
            {newsData.news.slice(0, 10).map((item) => (
              <li key={item.date + item.text}><time>{item.date}</time><span>{item.text}</span></li>
            ))}
          </ul>
        </section>
        <section>
          <div className="section-heading"><div><p className="section-label">クラブ案内</p><h2>CLUB GUIDE</h2></div></div>
          <div className="guide-grid">
            {navigationItems.map((item) => <Link href={item.href} key={item.href}><strong>{item.label}</strong><span aria-hidden="true">↗</span><p>{item.description}</p></Link>)}
          </div>
        </section>
      </div>
    </main>
  );
}
