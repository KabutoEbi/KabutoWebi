import Image from "next/image";

export default function TeamHero() {
  return (
    <section className="club-hero" aria-labelledby="team-name">
      <div className="jersey" aria-hidden="true" />
      <div className="club-wrap hero-inner">
        <div className="hero-copy">
          <h1 id="team-name">FC.<br />KABUTOEBI<span>.</span></h1>
        </div>
        <div className="crest-stage">
          <div className="crest-orbit" aria-hidden="true"><i /><b /></div>
          <Image alt="FC. KabutoEbiのエンブレム" src="/images/emblem.png" width={225} height={278} preload className="hero-crest" />
          <small>EST. 2026</small>
        </div>
      </div>
    </section>
  );
}
