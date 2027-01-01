import prefectures from "../../data/prefectures.json";
import AboutSection from "./AboutSection";

export default function TravelMap({ visitedPrefectures }: { visitedPrefectures: readonly string[] }) {
  const visited = new Set(visitedPrefectures);

  return (
    <AboutSection
      item="office-map"
      title="旅の記録"
      putDown="地図を戻す"
      preview={
        <svg viewBox="0 0 378 416" aria-hidden="true">
          <g id="framed-map">
            <rect x="4" y="4" width="370" height="408" rx="2" fill="#fff6d8" stroke="black" strokeWidth="8" />
            <rect x="16" y="16" width="346" height="384" fill="none" stroke="#956d3c" strokeWidth="16" />
            <rect x="21" y="21" width="336" height="374" fill="none" stroke="black" strokeWidth="6" />
            <svg x="34" y="65" width="310" height="302" viewBox="97 -1 341 385" stroke="#fff5df" strokeWidth="1.4" strokeLinejoin="round">
              {/* Show Okinawa in the lower right so the main islands are centered. */}
              {Object.entries(prefectures).map(([name, path]) => (
                <path
                  key={name}
                  d={path}
                  transform={name === "沖縄" ? "translate(295 -179) scale(1.08)" : undefined}
                  fill={visited.has(name) ? "#007669" : "#b9ab91"}
                />
              ))}
              <path d="M273 383v-50l94-60h70" stroke="#956d3c" strokeWidth="1.5" fill="none" />
            </svg>
          </g>
          <line x1="39" y1="57" x2="177" y2="57" stroke="black" strokeWidth="2.5" />
        </svg>
      }
    >
      <svg
        className="travel-map"
        viewBox="0 0 378 416"
        role="img"
        aria-label={`一人旅の記録。訪れた都道府県（緑）: ${visitedPrefectures.join("、")}`}
      >
        <use href="#framed-map" />
        <text x="108" y="50" textAnchor="middle" fontSize="20" fontWeight="bold" fill="black">一人旅の記録</text>
      </svg>
      <p className="map-credit">
        地図 <a href="https://mapsvg.com/maps/japan">MapSVG</a> ／{" "}
        <a href="https://github.com/VictorCazanave/svg-maps/tree/master/packages/japan">Victor Cazanave</a>
        （<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>）を再配置・色分け
      </p>
    </AboutSection>
  );
}
