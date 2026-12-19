import Image from "next/image";
import academyData from "../../data/academy.json";
import PageTitle from "../_components/PageTitle";

export default function AcademyPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-9 sm:px-8 sm:py-14">
      <PageTitle english="ACADEMY">下部組織</PageTitle>

      <ul className="mt-8 grid list-none gap-4 p-0">
        {academyData.links.map((link) => (
          <li key={link.name}>
            <a
              className="flex min-h-24 items-center gap-4 border-l-4 border-navy-500 bg-white p-4 text-inherit no-underline ring-1 ring-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-600 sm:min-h-28 sm:gap-6 sm:p-6"
              href={link.url}
              rel="noopener noreferrer"
              target="_blank"
            >
              <Image
                alt=""
                className="size-10 shrink-0 object-contain sm:size-12"
                height={48}
                src={link.icon}
                width={48}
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
