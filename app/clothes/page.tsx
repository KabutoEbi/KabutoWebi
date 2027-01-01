import Image from "next/image";
import SceneImage from "../_components/SceneImage";
import ExternalLink from "../_components/ExternalLink";
import linksData from "../../data/links.json";
import Arrow from "../_components/Arrow";
import BackToStreetButton from "../_components/BackToStreetButton";
import "./clothes.css";

const racks = [
  [
    { name: "鰤ティッシュ Tシャツ", image: "buri-tissue-t-shirt", path: "18652970/t-shirt" },
    { name: "The ZEN Tシャツ", image: "the-zen-t-shirt", path: "18653084/t-shirt" },
    { name: "int Tシャツ", image: "int-t-shirt", path: "20253981/t-shirt" },
  ],
  [
    { name: "鰤ティッシュ パーカー", image: "buri-tissue-hoodie", path: "18652970/hoodie" },
    { name: "The ZEN パーカー", image: "the-zen-hoodie", path: "18653084/hoodie" },
  ],
];

export default function ClothesPage() {
  const store = linksData.links.find(link => link.name === "SUZURI")?.url ?? "https://suzuri.jp/KabutoEbi";

  return (
    <main className="scene clothes">
      <h1 className="sr-only">Clothes</h1>
      <SceneImage src="/background/bg-clothes.png" />
      {racks.map(products => (
        <div className="clothes-rack" key={products[0].path}>
          {products.map(({ name, image, path }) => (
            <ExternalLink key={path} href={`${store}/${path}/s/white`}>
              <svg aria-hidden="true" viewBox="0 -34 270 130" stroke="black" strokeLinecap="round">
                <path d="M115 0a20 20 0 1 1 20 20v16" fill="none" strokeWidth="12" />
                <path d="M115 0a20 20 0 1 1 20 20v16" fill="none" stroke="#ccc" strokeWidth="6" />
                <path
                  d="M124 32Q135 24 146 32L200 74Q207 80 200 91H70Q63 80 70 74Z"
                  fill="#d89324"
                  strokeWidth="6"
                  strokeLinejoin="round"
                />
              </svg>
              <Image src={`/clothes/${image}.png`} alt={name} width={1024} height={1024} sizes="min(30vw, 17dvh, 270px)" />
            </ExternalLink>
          ))}
        </div>
      ))}
      <nav className="clothes-links">
        <BackToStreetButton />
        <ExternalLink href={store} className="back-to-street">
          SUZURIで見る <Arrow />
        </ExternalLink>
      </nav>
    </main>
  );
}
