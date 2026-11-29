const regions = [
  { name: "北海道", prefectures: ["北海道"] },
  { name: "東北", prefectures: ["青森", "岩手", "宮城", "秋田", "山形", "福島"] },
  { name: "関東", prefectures: ["茨城", "栃木", "群馬", "埼玉", "千葉", "東京", "神奈川"] },
  { name: "中部", prefectures: ["新潟", "富山", "石川", "福井", "山梨", "長野", "岐阜", "静岡", "愛知"] },
  { name: "近畿", prefectures: ["三重", "滋賀", "京都", "大阪", "兵庫", "奈良", "和歌山"] },
  { name: "中国", prefectures: ["鳥取", "島根", "岡山", "広島", "山口"] },
  { name: "四国", prefectures: ["徳島", "香川", "愛媛", "高知"] },
  { name: "九州・沖縄", prefectures: ["福岡", "佐賀", "長崎", "熊本", "大分", "宮崎", "鹿児島", "沖縄"] },
];

export default function PrefectureTravelList({ visited }: { visited: readonly string[] }) {
  const visitedPrefectures = new Set(visited);

  return (
    <div className="mt-6 grid gap-3 text-left">
      {regions.map((region) => (
        <section
          className="grid grid-cols-[5rem_minmax(0,1fr)] items-center gap-3 sm:grid-cols-[6rem_minmax(0,1fr)]"
          key={region.name}
        >
          <h3 className="text-sm font-extrabold text-teal-950 sm:text-base">
            {region.name}
          </h3>
          <ul className="flex list-none gap-2 overflow-x-auto p-0 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {region.prefectures.map((prefecture) => {
              const isVisited = visitedPrefectures.has(prefecture);

              return (
                <li
                  className={`shrink-0 rounded-md px-2.5 py-1.5 text-sm font-semibold ${
                    isVisited ? "bg-teal-500 text-white" : "bg-slate-100 text-slate-500"
                  }`}
                  key={prefecture}
                >
                  {prefecture}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
