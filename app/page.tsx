import Image from "next/image";
import Link from "next/link";
import StreetSky from "./_components/StreetSky";
import iconImage from "../public/images/icon.png";
import { destinations } from "./_components/navigation";

export default function Home() {
  return (
    <main className="scene">
      <StreetSky />
      <Image
        className="home-map"
        src="/background/bg-map.png"
        alt="左から青がAbout、緑がClothes、オレンジがLinks、ピンクがWorks"
        width={900}
        height={1600}
        unoptimized
        loading="eager"
      />
      <nav className="home-menu" aria-label="建物からページを選ぶ">
        {destinations.map(({ href, label }) => (
          <Link key={href} href={href} className="building" aria-label={label} />
        ))}
      </nav>
      <Image className="home-icon" src={iconImage} alt="" width={110} />
      <small className="home-copyright">&copy; {new Date().getFullYear()} KabutoEbi</small>
    </main>
  );
}
