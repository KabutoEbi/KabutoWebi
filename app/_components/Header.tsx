import Image from "next/image";
import Link from "next/link";
import MobileMenu from "./MobileMenu";
import { navigationItems } from "./navigation";

export default function Header() {
  return (
    <header className="club-header">
      <div className="club-wrap header-inner">
        <Link className="brand" href="/">
          <Image alt="" height={44} src="/images/emblem.png" width={36} />
          <span>FC. KABUTOEBI</span>
        </Link>
        <nav aria-label="メインメニュー" className="desktop-nav">
          {navigationItems.map(({href, label}) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <MobileMenu />
      </div>
    </header>
  );
}
