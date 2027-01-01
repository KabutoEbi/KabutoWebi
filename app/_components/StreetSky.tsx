"use client";

import Image from "next/image";
import { useState } from "react";
import { TbMoon, TbSun } from "react-icons/tb";

const darkMode = "(prefers-color-scheme: dark)";
const nightImage = "/background/bg-nightly.png";

export default function StreetSky() {
  const [night, setNight] = useState<boolean>();

  return (
    <>
      <picture>
        {night === undefined && <source media={darkMode} srcSet={nightImage} />}
        <Image
          src={night ? nightImage : "/background/bg-daily.png"}
          alt=""
          width={900}
          height={1600}
          unoptimized
          loading="eager"
        />
      </picture>
      <button
        type="button"
        className="home-sky"
        aria-label="昼と夜を切り替える"
        data-night={night}
        onClick={() => setNight(current => !(current ?? window.matchMedia(darkMode).matches))}
      >
        <TbSun className="home-sun" aria-hidden="true" />
        <TbMoon className="home-moon" aria-hidden="true" />
      </button>
    </>
  );
}
