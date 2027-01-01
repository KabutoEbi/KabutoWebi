import linksData from "../../data/links.json";
import Arrow from "../_components/Arrow";

const products = [
  "https://suzuri.jp/KabutoEbi/18652970/t-shirt/s/white/embed",
  "https://suzuri.jp/KabutoEbi/18653084/t-shirt/s/white/embed",
  "https://suzuri.jp/KabutoEbi/20253981/t-shirt/s/white/embed",
  "https://suzuri.jp/KabutoEbi/18652970/hoodie/s/white/embed",
  "https://suzuri.jp/KabutoEbi/18653084/hoodie/s/white/embed",
];

export default function ClothesPage() {
  const store = linksData.links.find(link => link.name === "SUZURI");

  return (
    <main className="wrap interior clothes">
      <header className="clothes-heading">
        <h1>Clothes</h1>
        {store && (
          <a href={store.url} target="_blank" rel="noopener noreferrer">
            SUZURIで見る <Arrow />
          </a>
        )}
      </header>
      <div className="products">
        {products.map((src, index) => (
          <iframe key={src} title={`SUZURIの商品 ${index + 1}`} height="162" width="375" src={src} />
        ))}
      </div>
    </main>
  );
}
