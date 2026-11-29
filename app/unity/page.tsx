import BackLink from "../_components/BackLink";

export default function UnityPage() {
  return (
    <main className="mx-auto max-w-5xl px-3 py-8 sm:px-8 sm:py-14">
      <div className="flex items-center gap-4">
        <BackLink />
        <h1 className="text-2xl font-black tracking-tight sm:text-3xl">
          賽の河原の石積み
        </h1>
      </div>
      <iframe
        allow="fullscreen"
        allowFullScreen
        className="mx-auto mt-6 block aspect-[8/5] w-full max-w-4xl border-4 border-teal-500 bg-[#231f20] sm:mt-8"
        src="/unity-build/index.html"
        title="賽の河原の石積み"
      />
    </main>
  );
}
