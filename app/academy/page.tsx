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
    <main className="mx-auto max-w-4xl px-4 py-9 sm:px-8 sm:py-14">
      <h1 className="border-l-4 border-teal-500 pl-3 text-3xl font-black tracking-tight">下部組織</h1>

      <ul className="mt-8 grid list-none gap-4 p-0">
        {links.map((link) => (
          <li key={link.name}>
            <a
              className="flex min-h-24 items-center gap-4 border-l-4 border-teal-500 bg-white p-4 text-inherit no-underline ring-1 ring-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-club sm:min-h-28 sm:gap-6 sm:p-6"
              href={link.url}
              rel="noopener noreferrer"
              target="_blank"
            >
              <Image
                src={link.icon}
                alt=""
                width={48}
                height={48}
                className="size-10 shrink-0 object-contain sm:size-12"
              />

              <div className="flex min-w-0 flex-col gap-2">
                <strong className="text-lg font-extrabold sm:text-xl">
                  {link.name}
                </strong>
                <span className="text-sm [overflow-wrap:anywhere] text-slate-500 sm:text-base">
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
