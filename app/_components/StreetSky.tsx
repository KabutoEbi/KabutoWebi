"use client";

import { useState } from "react";
import { TbMoon, TbSun } from "react-icons/tb";
import SceneImage from "./SceneImage";

const darkMode = "(prefers-color-scheme: dark)";
const nightImage = "/background/bg-nightly.png";

export default function StreetSky() {
  const [night, setNight] = useState<boolean>();

  return (
    <>
      <picture>
        {night === undefined && <source media={darkMode} srcSet={nightImage} />}
        <SceneImage src={night ? nightImage : "/background/bg-daily.png"} />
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
