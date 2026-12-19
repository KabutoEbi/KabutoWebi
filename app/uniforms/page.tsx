import uniformsData from "../../data/uniforms.json";
import PageTitle from "../_components/PageTitle";

export default function UniformsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-9 sm:px-8 sm:py-14">
      <PageTitle english="CLUB KITS">ユニフォーム</PageTitle>
      {uniformsData.groups.map((group) => (
        <section className="mt-10" key={group.title}>
          <h2 className="pb-3 text-xl font-extrabold">{group.title}</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {group.uniforms.map((uniform) => (
              <article
                className="border-t-4 border-navy-500 bg-white p-3 ring-1 ring-slate-200 sm:p-4"
                key={uniform.src}
              >
                <h3 className="mb-3 text-base font-bold">{uniform.role}</h3>
                <iframe
                  className="block w-full border-0"
                  height="162"
                  loading="lazy"
                  src={uniform.src}
                  title={`${group.title} ${uniform.role}`}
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
