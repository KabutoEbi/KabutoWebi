import Link from "next/link";
import Arrow from "./Arrow";

type Props = { className?: string; label?: string };

export default function BackToStreetButton({ className = "", label = "街に戻る" }: Props) {
  return (
    <Link href="/" className={`back-to-street ${className}`}>
      <Arrow />
      {label}
    </Link>
  );
}
