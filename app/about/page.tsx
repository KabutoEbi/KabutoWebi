import "./about.css";
import Image from "next/image";
import { TbBike, TbCode, TbMap2, TbTrophy } from "react-icons/tb";
import profileData from "../../data/manager.json";
import iconImage from "../../public/images/icon.png";
import roadbikeImage from "../../public/images/roadbike.png";
import BackToStreetButton from "../_components/BackToStreetButton";
import TechnologyIcon from "../_components/TechnologyIcon";
import AboutSection from "./AboutSection";
import CopyEmailButton from "./CopyEmailButton";
import PrefectureTravelList from "./PrefectureTravelList";

const emailAddress = "kabutoebi1729@gmail.com";

type InfoRow = { label: string; value: string };

function InfoTable({ rows, showIcons = false }: { rows: readonly InfoRow[]; showIcons?: boolean }) {
  return (
    <table>
      <tbody>
        {rows.map(({ label, value }) => (
          <tr key={label}>
            <th scope="row">
              <span>
                {showIcons && <TechnologyIcon name={label} />}
                {label}
              </span>
            </th>
            <td>{value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function AboutPage() {
  return (
    <main className="scene about">
      <Image src="/background/bg-about.webp" alt="" width={992} height={1586} unoptimized loading="eager" />
      <section className="profile-note" aria-labelledby="profile-name">
        <header className="profile-header">
          <Image src={iconImage} alt="" sizes="min(24vw, 13.5dvh, 216px)" loading="eager" />
          <div>
            <p>About</p>
            <h1 id="profile-name">KabutoEbi</h1>
          </div>
        </header>
        <div className="profile-bio">
          {profileData.profile.map(line => <p key={line}>{line}</p>)}
        </div>
        <div className="profile-contact" id="contact">
          <a href={`mailto:${emailAddress}`}>{emailAddress}</a>
          <CopyEmailButton email={emailAddress} />
        </div>
        <div className="profile-menu">
          <AboutSection title="Awards" icon={<TbTrophy aria-hidden="true" />}>
            <dl className="profile-awards">
              {profileData.awards.map(award => (
                <div key={award.label}>
                  <dt>{award.label}</dt>
                  <dd>{award.value}</dd>
                </div>
              ))}
            </dl>
          </AboutSection>
          <AboutSection title="Skills" icon={<TbCode aria-hidden="true" />}>
            <InfoTable rows={profileData.techStack} showIcons />
          </AboutSection>
          <AboutSection title="Road Bike" icon={<TbBike aria-hidden="true" />}>
            <Image
              alt="LOUIS GARNEAU AXISのロードバイク"
              className="bike-photo"
              sizes="(max-width: 540px) 82vw, 460px"
              src={roadbikeImage}
            />
            <dl className="riding-stats" aria-label="ライディングデータ">
              {profileData.ridingData.map(row => (
                <div key={row.label}><dt>{row.label}</dt><dd>{row.value}</dd></div>
              ))}
            </dl>
            <h3>スペック</h3>
            <InfoTable rows={profileData.bikeSpecs} />
            <p>そろそろ新しいの欲しい</p>
          </AboutSection>
          <AboutSection title="Travel Log" icon={<TbMap2 aria-hidden="true" />}>
            <p>訪れた都道府県 <strong>{profileData.visitedPrefectures.length} / 47</strong></p>
            <PrefectureTravelList visited={profileData.visitedPrefectures} />
          </AboutSection>
        </div>
      </section>
      <BackToStreetButton className="about-back" />
    </main>
  );
}
