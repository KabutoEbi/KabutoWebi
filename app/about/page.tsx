import "./about.css";
import Image from "next/image";
import profileData from "../../data/manager.json";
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
              className="border-b border-white/15 py-3 pr-3 text-left text-sm font-semibold sm:pr-4 sm:text-base"
              scope="row"
            >
              {row.label}
            </th>
            <td className="border-b border-white/15 py-3 pl-2 text-right text-sm text-zinc-400 sm:text-base">
              {row.value}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function AboutPage() {
  return (
    <main className="wrap interior">
      <header className="profile-header">
        <div className="profile-cover">
          <div>
            <p className="section-label">About</p>
            <h1 className="profile-title">KabutoEbi</h1>
            <div className="profile-bio">
              {profileData.profile.map(line => <p key={line}>{line}</p>)}
            </div>
          </div>
          <Image
            alt="KabutoEbiのアイコン"
            className="portrait"
            preload
            src={iconImage}
            sizes="(max-width: 650px) 180px, 320px"
          />
        </div>
      </header>

      <div className="profile-content">
        <section id="contact" className="profile-contact">
          <h2>メールアドレス</h2>
          <span>{emailAddress}</span>
          <CopyEmailButton />
        </section>

        <section className="profile-skills">
          <h2>Skill Set</h2>
          <InfoTable rows={profileData.techStack} />
        </section>

        <section>
          <h2>Road Bike</h2>
          <Image
            alt="LOUIS GARNEAU AXISのロードバイク"
            className="bike-photo"
            sizes="(max-width: 760px) 89vw, 55vw"
            src={roadbikeImage}
          />
          <dl className="riding-stats" aria-label="ライディングデータ">
            {profileData.ridingData.map(row => (
              <div key={row.label}><dt>{row.label}</dt><dd>{row.value}</dd></div>
            ))}
          </dl>
          <h3 className="mt-5 font-bold">スペック</h3>
          <InfoTable rows={profileData.bikeSpecs} />
          <p className="mt-3 text-sm text-zinc-400">そろそろ新しいの欲しい</p>
        </section>

        <section className="travel-record">
          <h2>Travel Log</h2>
          <p>訪れた都道府県 <strong>{profileData.visitedPrefectures.length} / 47</strong></p>
          <PrefectureTravelList visited={profileData.visitedPrefectures} />
        </section>
      </div>
    </main>
  );
}
