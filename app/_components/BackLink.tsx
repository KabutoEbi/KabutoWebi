import Link from "next/link";
import { TbChevronLeft } from "react-icons/tb";

export default function BackLink() {
  return (
    <Link
      aria-label="制作物一覧に戻る"
      className="back-link"
      href="/works"
    >
      <TbChevronLeft className="size-7" aria-hidden="true" />
    </Link>
  );
}
