import "./about.css";
import Image from "next/image";
import profileData from "../../data/manager.json";
import roadbikeImage from "../../public/images/roadbike.png";
import TechnologyIcon from "../_components/TechnologyIcon";
import CopyEmailButton from "./CopyEmailButton";
import PrefectureTravelList from "./PrefectureTravelList";
import { emailAddress } from "./constants";

type InfoRow = { label: string; value: string };

function InfoTable({ rows, showIcons = false }: { rows: readonly InfoRow[]; showIcons?: boolean }) {
  return (
    <table className="w-full border-collapse">
      <tbody>
        {rows.map((row) => (
          <tr key={row.label}>
            <th
              className="border-b border-white/15 py-3 pr-3 text-left text-sm font-semibold sm:pr-4 sm:text-base"
              scope="row"
            >
              <span className="flex items-center gap-3">
                {showIcons && <TechnologyIcon name={row.label} />}
                {row.label}
              </span>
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
    <main className="wrap interior about">
      <header className="profile-header text-center">
        <p className="section-label">About</p>
        <h1>KabutoEbi</h1>
        <div className="profile-bio">
          {profileData.profile.map(line => <p key={line}>{line}</p>)}
        </div>
      </header>
      <section id="contact" className="profile-contact">
        <div>
          <h2>メールアドレス</h2>
          <span>{emailAddress}</span>
        </div>
        <CopyEmailButton />
      </section>

      <div className="about-section about-columns">
        <section>
          <h2>Awards</h2>
          <dl className="profile-awards">
            {profileData.awards.map(award => (
              <div key={award.label}>
                <dt>{award.label}</dt>
                <dd>{award.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <h2>Skill</h2>
          <InfoTable rows={profileData.techStack} showIcons />
        </section>
      </div>

      <section className="about-section">
        <h2>Road Bike</h2>
        <div className="about-columns">
          <div>
            <Image
              alt="LOUIS GARNEAU AXISのロードバイク"
              className="bike-photo"
              sizes="(max-width: 800px) 90vw, (max-width: 1372px) 46vw, 630px"
              src={roadbikeImage}
            />
            <dl className="riding-stats" aria-label="ライディングデータ">
              {profileData.ridingData.map(row => (
                <div key={row.label}><dt>{row.label}</dt><dd>{row.value}</dd></div>
              ))}
            </dl>
          </div>
          <div>
            <h3 className="font-bold">スペック</h3>
            <InfoTable rows={profileData.bikeSpecs} />
            <p className="mt-3 text-sm text-zinc-400">そろそろ新しいの欲しい</p>
          </div>
        </div>
      </section>

      <section className="about-section">
        <div className="travel-heading">
          <h2>Travel Log</h2>
          <p>訪れた都道府県 <strong>{profileData.visitedPrefectures.length} / 47</strong></p>
        </div>
        <PrefectureTravelList visited={profileData.visitedPrefectures} />
      </section>
    </main>
  );
}
