import "./manager.css";
import Image from "next/image";
import managerData from "../../data/manager.json";
import iconImage from "../../public/images/icon.png";
import roadbikeImage from "../../public/images/roadbike.png";
import CopyEmailButton from "./CopyEmailButton";
import PrefectureTravelList from "./PrefectureTravelList";
import { emailAddress } from "./constants";

type InfoRow = { label: string; value: string };

function InfoTable({ rows }: { rows: readonly InfoRow[] }) {
  return (
    <table className="w-full border-collapse">
      <tbody>
        {rows.map((row) => (
          <tr key={row.label}>
            <th
              className="border-b border-navy-100 py-3 pr-3 text-left text-sm font-semibold sm:pr-4 sm:text-base"
              scope="row"
            >
              {row.label}
            </th>
            <td className="border-b border-navy-100 py-3 pl-2 text-right text-sm text-slate-600 sm:text-base">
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
    <main>
      <header className="club-hero">
        <div className="jersey" aria-hidden="true" />
        <div className="club-wrap manager-cover">
          <div>
            <p className="section-label">監督プロフィール</p>
            <h1 className="club-headline">KabutoEbi<span>.</span></h1>
            <div className="manager-bio">
              {managerData.profile.map(line => <p key={line}>{line}</p>)}
            </div>
          </div>
          <figure className="staff-pass">
            <figcaption><span>FC. KABUTOEBI</span><span>STAFF</span></figcaption>
            <div className="staff-portrait"><Image alt="KabutoEbiのアイコン" preload src={iconImage} sizes="(max-width: 650px) 230px, 300px" /></div>
            <p>HEAD COACH</p>
          </figure>
        </div>
      </header>

      <div className="club-wrap manager-content">
        <section className="manager-contact">
          <h2>メールアドレス</h2>
          <a href={`mailto:${emailAddress}`}>{emailAddress}</a>
          <CopyEmailButton />
        </section>

        <section className="manager-skills">
          <header className="manager-heading"><p className="section-label">技術スタック</p><h2>SKILL SET</h2></header>
          <InfoTable rows={managerData.techStack} />
        </section>

        <section>
          <header className="manager-heading"><p className="section-label">ロードバイク</p><h2>ROAD BIKE</h2></header>
          <Image
            alt="LOUIS GARNEAU AXISのロードバイク"
            className="bike-photo"
            sizes="(max-width: 760px) 89vw, 55vw"
            src={roadbikeImage}
          />
          <dl className="riding-stats" aria-label="ライディングデータ">
            {managerData.ridingData.map(row => (
              <div key={row.label}><dt>{row.label}</dt><dd>{row.value}</dd></div>
            ))}
          </dl>
          <h3 className="mt-5 font-bold">スペック</h3>
          <InfoTable rows={managerData.bikeSpecs} />
          <p className="mt-3 text-sm text-slate-600">そろそろ新しいの欲しい</p>
        </section>

        <section className="travel-record">
          <header className="manager-heading">
            <p className="section-label">一人旅</p><h2>TRAVEL LOG</h2>
          </header>
          <p>訪れた都道府県 <strong>{managerData.visitedPrefectures.length} / 47</strong></p>
          <PrefectureTravelList visited={managerData.visitedPrefectures} />
        </section>
      </div>
    </main>
  );
}
