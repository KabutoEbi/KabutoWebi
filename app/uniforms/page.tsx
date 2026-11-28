export default function UniformsPage() {
  const uniformGroups = [
    {
      title: "メイン",
      uniforms: [
        "https://suzuri.jp/KabutoEbi/18652970/t-shirt/s/white/embed",
        "https://suzuri.jp/KabutoEbi/18653084/t-shirt/s/white/embed",
      ],
    },
    {
      title: "サブ",
      uniforms: [
        "https://suzuri.jp/KabutoEbi/20253981/t-shirt/s/white/embed",
        "https://suzuri.jp/KabutoEbi/18324437/t-shirt/s/white/embed",
      ],
    },
    {
      title: "冬服",
      uniforms: [
        "https://suzuri.jp/KabutoEbi/18652970/hoodie/s/white/embed",
        "https://suzuri.jp/KabutoEbi/18653084/hoodie/s/white/embed",
      ],
    },
  ];

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-8 sm:py-14">
      <h1 className="text-3xl font-black tracking-tight">ユニフォーム</h1>
      {uniformGroups.map((group) => (
        <section className="mt-10" key={group.title}>
          <h2 className="border-b border-slate-200 pb-3 text-xl font-extrabold">
            {group.title}
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {group.uniforms.map((src, index) => (
              <article
                className="rounded-2xl border border-slate-200 bg-white p-4"
                key={src}
              >
                <h3 className="mb-3 text-base font-bold">
                  {index === 0 ? "フィールド" : "GK"}
                </h3>
                <iframe
                  className="block w-full border-0"
                  height="162"
                  loading="lazy"
                  src={src}
                  title={`${group.title} ${index === 0 ? "フィールド" : "GK"}`}
                  width="375"
                />
              </article>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
