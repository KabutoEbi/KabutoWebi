import BackLink from "../_components/BackLink";
import veryFunnyData from "../../data/veryfunny.json";

export default function VeryFunnyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-9 sm:px-8 sm:py-14">
      <div className="flex items-center gap-4">
        <BackLink />
        <h1 className="text-3xl font-semibold tracking-tight">veryfunny</h1>
      </div>
      <ul className="mt-8 divide-y divide-zinc-800 border-y border-zinc-800 leading-7">
        {veryFunnyData.jokes.map((joke) => (
          <li className="py-4" key={joke}>{joke}</li>
        ))}
      </ul>
    </main>
  );
}
