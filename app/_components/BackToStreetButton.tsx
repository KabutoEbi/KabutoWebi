import Link from "next/link";
import Arrow from "./Arrow";

export default function BackToStreetButton({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`back-to-street ${className}`}>
      <Arrow />
      街に戻る
    </Link>
  );
}
