import Image from "next/image";
import iconImage from "../../public/images/icon.png";
import roadbikeImage from "../../public/images/roadbike.png";
import CopyEmailButton from "./CopyEmailButton";
import PrefectureTravelList from "./PrefectureTravelList";

type InfoRow = readonly [label: string, value: string];

const techStack: InfoRow[] = [
  ["C++", "そこそこ"],
  ["Unity", "ある程度"],
  ["React", "ある程度"],
  ["Flutter", "ある程度"],
  ["Git", "基本的な操作"],
  ["AtCoder", "茶"],
  ["Japanese", "ぎりぎり"],
];

const bikeSpecs: InfoRow[] = [
  ["メーカー", "LOUIS GARNEAU"],
  ["モデル", "AXIS"],
  ["年式", "2016年"],
  ["変速段数", "2×8"],
  ["重量", "約9.4kg"],
  ["タイヤサイズ", "700×25c"],
];

const ridingData: InfoRow[] = [
  ["総走行距離", "約610km"],
  ["最長距離", "110km"],
  ["平均速度", "28km/h"],
];

const visitedPrefectures = ["北海道", "神奈川", "東京", "石川", "滋賀", "兵庫", "京都", "大阪", "奈良"];
const cardClass = "border-t-4 border-teal-500 bg-white p-5 text-center ring-1 ring-slate-200 sm:p-8";

function InfoTable({ rows }: { rows: InfoRow[] }) {
  return (
    <table className="mx-auto w-full max-w-2xl border-collapse">
      <tbody>
        {rows.map(([label, value]) => (
          <tr key={label}>
            <th
              className="border-b border-teal-100 py-3 pr-3 text-left text-sm font-semibold sm:pr-4 sm:text-base"
              scope="row"
            >
              {label}
            </th>
            <td className="border-b border-teal-100 py-3 pl-2 text-right text-sm text-slate-600 sm:text-base">
              {value}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function ManagerPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-9 sm:px-8 sm:py-14">
      <h1 className="mx-auto w-fit border-b-4 border-teal-500 px-3 pb-2 text-center text-3xl font-black tracking-tight">
        監督
      </h1>

      <div className="mt-8 grid gap-5">
        <section className={cardClass}>
          <div className="flex flex-col items-center gap-4">
            <div>
              <h2 className="text-xl font-extrabold">KabutoEbi</h2>
            </div>
            <Image
              alt="KabutoEbiのアイコン"
              className="h-auto w-40 rounded-full sm:w-48"
              priority
              src={iconImage}
            />
          </div>
          <div className="mt-6 space-y-2 leading-7 text-slate-600">
            <p>高専4年生</p>
            <p>電気情報工学科（電気分野は苦手）</p>
            <p>趣味: サッカー / ロードバイク / 一人旅</p>
            <p>主にFlutterでアプリ開発をしています</p>
            <p>時々，電子工作・ゲーム制作・競プロ・Web開発をします</p>
          </div>
        </section>

        <section className={`${cardClass} relative`}>
          <CopyEmailButton />
          <h2 className="mb-4 px-10 text-xl font-extrabold">メールアドレス</h2>
          <p className="[overflow-wrap:anywhere] text-slate-600">
            kabutoebi1729@gmail.com
          </p>
        </section>

        <section className={cardClass}>
          <h2 className="mb-5 text-xl font-extrabold">技術スタック</h2>
          <InfoTable rows={techStack} />
        </section>

        <section className={cardClass}>
          <h2 className="mb-5 text-xl font-extrabold">ロードバイク</h2>
          <Image
            alt="LOUIS GARNEAU AXISのロードバイク"
            className="mx-auto h-auto w-full max-w-lg"
            src={roadbikeImage}
          />
          <div className="mt-6 grid gap-8">
            <div>
              <h3 className="mb-3 font-bold">スペック</h3>
              <InfoTable rows={bikeSpecs} />
            </div>
            <div>
              <h3 className="mb-3 font-bold">ライディングデータ</h3>
              <InfoTable rows={ridingData} />
              <p className="mt-4 text-slate-500">そろそろ新しいの欲しい</p>
            </div>
          </div>
        </section>

        <section className={cardClass}>
          <h2 className="mb-5 text-xl font-extrabold">一人旅</h2>
          <p className="font-semibold">これまでに訪れた都道府県</p>
          <PrefectureTravelList visited={visitedPrefectures} />
        </section>
      </div>
    </main>
  );
}
