import Image from "next/image";
import SceneImage from "../_components/SceneImage";
import profileData from "../../data/manager.json";
import iconImage from "../../public/images/icon.png";
import roadbikeImage from "../../public/images/roadbike.png";
import BackToStreetButton from "../_components/BackToStreetButton";
import TechnologyIcon from "../_components/TechnologyIcon";
import TravelMap from "./TravelMap";
import AboutSection from "./AboutSection";
import CopyEmailButton from "./CopyEmailButton";
import "./about.css";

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
      <h1 className="sr-only">About KabutoEbi</h1>
      <SceneImage src="/background/bg-about.png" />

      <AboutSection item="office-profile" title="自己紹介" putDown="紙を置く">
        <div className="profile-paper">
          <div className="profile-header">
            <Image src={iconImage} alt="" sizes="90px" />
            <h3>KabutoEbi</h3>
          </div>
          <div className="profile-bio">
            {profileData.profile.map(line => <p key={line}>{line}</p>)}
          </div>
          <div className="profile-skills">
            <h3>スキル</h3>
            <InfoTable rows={profileData.techStack} showIcons />
          </div>
          <aside className="email-note">
            <h3>メールアドレス</h3>
            <div className="profile-contact" id="contact">
              <a href={`mailto:${emailAddress}`}>{emailAddress}</a>
              <CopyEmailButton email={emailAddress} />
            </div>
          </aside>
        </div>
      </AboutSection>

      <AboutSection
        item="office-bike"
        title="ロードバイク"
        putDown="写真を置く"
        back={
          <div className="bike-info" style={{ aspectRatio: roadbikeImage.width / roadbikeImage.height }}>
            <InfoTable rows={profileData.bikeSpecs} />
          </div>
        }
      >
        <Image
          alt="LOUIS GARNEAU AXISのロードバイク"
          className="bike-photo"
          unoptimized
          src={roadbikeImage}
        />
      </AboutSection>

      <TravelMap visitedPrefectures={profileData.visitedPrefectures} />

      <AboutSection item="office-awards" title="Awards" putDown="表彰状を置く">
        <h2>表彰状</h2>
        <dl className="profile-awards">
          {profileData.awards.map(award => (
            <div key={award.label}>
              <dt>{award.label}</dt>
              <dd>{award.value}</dd>
            </div>
          ))}
        </dl>
      </AboutSection>

      <BackToStreetButton className="about-back" />
    </main>
  );
}
