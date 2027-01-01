import Link from "next/link";
import Arrow from "../_components/Arrow";

export default function UnityPage() {
  return (
    <main className="unity-player flex h-dvh flex-col items-center justify-center gap-4 bg-black pb-2">
      <iframe
        allow="fullscreen"
        allowFullScreen
        className="h-[min(62.5vw,600px)] min-h-0 w-full max-w-[960px]"
        src="/unity-build/index.html"
        title="賽の河原の石積み"
      />
      <Link className="back-to-street shrink-0" href="/works">
        <Arrow />
        Worksへ戻る
      </Link>
    </main>
  );
}
