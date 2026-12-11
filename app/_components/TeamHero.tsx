import Image from "next/image";
import { teamNameFont } from "../fonts";

export default function TeamHero() {
  return (
    <section
      aria-labelledby="team-name"
      className="border-b-4 border-teal-950 bg-teal-950 text-white"
    >
      <div className="mx-auto flex min-h-[22rem] max-w-6xl flex-col items-center justify-center gap-6 px-4 py-12 text-center sm:min-h-[30rem] sm:px-8 sm:py-16">
        <Image
          alt="FC. KabutoEbiのエンブレム"
          className="size-36 object-contain drop-shadow-xl sm:size-52"
          height={208}
          priority
          src="/images/emblem.png"
          width={208}
        />
        <h1
          className={`${teamNameFont.className} text-5xl tracking-wide sm:text-7xl lg:text-8xl`}
          id="team-name"
        >
          FC. KabutoEbi
        </h1>
      </div>
    </section>
  );
}
