import Image from "next/image";
import iconImage from "../../images/icon.png";
import roadbikeImage from "../../images/roadbike.png";
import CopyEmailButton from "./CopyEmailButton";

const techStack = [
  ["C++", "そこそこ"],
  ["Unity", "ある程度"],
  ["React", "ある程度"],
  ["Flutter", "ある程度"],
  ["Git", "基本的な操作"],
  ["AtCoder", "茶"],
  ["Japanese", "ぎりぎり"],
];

const bikeSpecs = [
  ["メーカー", "LOUIS GARNEAU"],
  ["モデル", "AXIS"],
  ["年式", "2016年"],
  ["変速段数", "2×8"],
  ["重量", "約9.4kg"],
  ["タイヤサイズ", "700×25c"],
];

const ridingData = [
  ["総走行距離", "約610km"],
  ["最長距離", "110km"],
  ["平均速度", "28km/h"],
];

function InfoTable({ rows }: { rows: string[][] }) {
  return (
    <table className="mx-auto w-full max-w-2xl border-collapse">
      <tbody>
        {rows.map(([label, value]) => (
          <tr key={label}>
            <th
              className="border-b border-slate-200 py-3 pr-4 text-left font-semibold"
              scope="row"
            >
              {label}
            </th>
            <td className="border-b border-slate-200 py-3 text-right text-slate-600">
              {value}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function ManagerPage() {
  const cardClass =
    "rounded-2xl border border-slate-200 bg-white p-6 text-center sm:p-8";

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-8 sm:py-14">
      <h1 className="text-center text-3xl font-black tracking-tight">監督</h1>

      <div className="mt-8 grid gap-5">
        <section className={cardClass}>
          <div className="flex flex-col items-center gap-4">
            <div>
              <h2 className="text-xl font-extrabold">KabutoEbi</h2>
            </div>
            <Image
              alt="KabutoEbiのアイコン"
              className="h-auto w-48 rounded-full"
              priority
              src={iconImage}
            />
          </div>
          <div className="mt-6 space-y-2 leading-7 text-slate-600">
            <p>高専4年生</p>
            <p>電気情報工学科（電気分野は苦手）</p>
            <p>趣味: ロードバイク / 一人旅</p>
            <p>主にFlutterでアプリ開発をしています</p>
            <p>
              時々，電子工作・ゲーム制作・競プロ・Web開発をします
            </p>
          </div>
        </section>

        <section className={`${cardClass} relative`}>
          <CopyEmailButton />
          <h2 className="mb-4 text-xl font-extrabold">メールアドレス</h2>
          <a
            className="inline-block [overflow-wrap:anywhere] rounded-lg text-club underline decoration-club/30 underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-club"
            href="mailto:kabutoebi1729@gmail.com"
          >
            kabutoebi1729@gmail.com
          </a>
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
          <p className="mt-3 leading-8 text-slate-600">
            北海道 / 神奈川 / 東京 / 石川 / 滋賀 / 兵庫 / 京都 / 大阪 / 奈良
          </p>
        </section>
      </div>
    </main>
  );
}
