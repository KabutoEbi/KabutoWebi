import BackLink from "../_components/BackLink";
import veryFunnyData from "../../data/veryfunny.json";

export default function VeryFunnyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-9 sm:px-8 sm:py-14">
      <div className="flex items-center gap-4">
        <BackLink />
        <h1 className="text-3xl font-black tracking-tight">veryfunny</h1>
      </div>
      <ul className="mt-8 grid gap-3 border-t-4 border-teal-500 bg-white py-5 pr-4 pl-9 leading-7 ring-1 ring-slate-200 marker:text-teal-600 sm:py-6 sm:pr-6 sm:pl-11">
        {veryFunnyData.jokes.map((joke) => (
          <li key={joke}>{joke}</li>
        ))}
      </ul>
    </main>
  );
}
