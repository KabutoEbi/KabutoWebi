export default function AcademyPage() {
  const links = [
    { name: "GitHub", url: "https://github.com/KabutoEbi" },
    { name: "Qiita", url: "https://qiita.com/KabutoEbi" },
    { name: "X", url: "https://x.com/KabutoEbi_mp3" },
    { name: "SUZURI", url: "https://suzuri.jp/KabutoEbi" },
  ];

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-8 sm:py-14">
      <h1 className="text-3xl font-black tracking-tight">下部組織</h1>
      <ul className="mt-8 grid list-none gap-4 p-0">
        {links.map((link) => (
          <li key={link.name}>
            <a
              className="flex min-h-28 flex-col justify-center gap-2 rounded-2xl border border-slate-200 bg-white p-6 text-inherit no-underline transition hover:border-slate-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-club"
              href={link.url}
              rel="noreferrer"
              target="_blank"
            >
              <strong className="text-xl font-extrabold">{link.name}</strong>
              <span className="[overflow-wrap:anywhere] text-slate-500">
                {link.url}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
