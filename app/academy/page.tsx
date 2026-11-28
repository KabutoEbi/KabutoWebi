import Image from "next/image";

export default function AcademyPage() {
  const links = [
    {
      name: "GitHub",
      url: "https://github.com/KabutoEbi",
      icon: "/images/icon/GitHub-icon.png",
    },
    {
      name: "Qiita",
      url: "https://qiita.com/KabutoEbi",
      icon: "/images/icon/qiita-icon.png",
    },
    {
      name: "X",
      url: "https://x.com/KabutoEbi_mp3",
      icon: "/images/icon/x-icon.png",
    },
    {
      name: "SUZURI",
      url: "https://suzuri.jp/KabutoEbi",
      icon: "/images/icon/surisurikun-icon.png",
    },
  ];

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-8 sm:py-14">
      <h1 className="text-3xl font-black tracking-tight">下部組織</h1>

      <ul className="mt-8 grid list-none gap-4 p-0">
        {links.map((link) => (
          <li key={link.name}>
            <a
              className="flex min-h-28 items-center gap-6 rounded-2xl border border-slate-200 bg-white p-6 text-inherit no-underline transition hover:border-slate-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-club"
              href={link.url}
              rel="noopener noreferrer"
              target="_blank"
            >
              <Image
                src={link.icon}
                alt=""
                width={48}
                height={48}
                className="size-12 shrink-0 object-contain"
              />

              <div className="flex min-w-0 flex-col gap-2">
                <strong className="text-xl font-extrabold">
                  {link.name}
                </strong>
                <span className="[overflow-wrap:anywhere] text-slate-500">
                  {link.url}
                </span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}