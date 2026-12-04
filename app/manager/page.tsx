import Image from "next/image";
import managerData from "../../data/manager.json";
import iconImage from "../../public/images/icon.png";
import roadbikeImage from "../../public/images/roadbike.png";
import CopyEmailButton from "./CopyEmailButton";
import PrefectureTravelList from "./PrefectureTravelList";
import { emailAddress } from "./constants";

type InfoRow = { label: string; value: string };

const cardClass = "border-t-4 border-teal-500 bg-white p-5 text-center ring-1 ring-slate-200 sm:p-8";

function InfoTable({ rows }: { rows: readonly InfoRow[] }) {
  return (
    <table className="mx-auto w-full max-w-2xl border-collapse">
      <tbody>
        {rows.map((row) => (
          <tr key={row.label}>
            <th
              className="border-b border-teal-100 py-3 pr-3 text-left text-sm font-semibold sm:pr-4 sm:text-base"
              scope="row"
            >
              {row.label}
            </th>
            <td className="border-b border-teal-100 py-3 pl-2 text-right text-sm text-slate-600 sm:text-base">
              {row.value}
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
              preload
              src={iconImage}
            />
          </div>
          <div className="mt-6 space-y-2 leading-7 text-slate-600">
            {managerData.profile.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </section>

        <section className={`${cardClass} relative`}>
          <CopyEmailButton />
          <h2 className="mb-4 px-10 text-xl font-extrabold">メールアドレス</h2>
          <p className="[overflow-wrap:anywhere] text-slate-600">
            {emailAddress}
          </p>
        </section>

        <section className={cardClass}>
          <h2 className="mb-5 text-xl font-extrabold">技術スタック</h2>
          <InfoTable rows={managerData.techStack} />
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
              <InfoTable rows={managerData.bikeSpecs} />
            </div>
            <div>
              <h3 className="mb-3 font-bold">ライディングデータ</h3>
              <InfoTable rows={managerData.ridingData} />
              <p className="mt-4 text-slate-500">そろそろ新しいの欲しい</p>
            </div>
          </div>
        </section>

        <section className={cardClass}>
          <h2 className="mb-5 text-xl font-extrabold">一人旅</h2>
          <p className="font-semibold">これまでに訪れた都道府県</p>
          <PrefectureTravelList visited={managerData.visitedPrefectures} />
        </section>
      </div>
    </main>
  );
}
