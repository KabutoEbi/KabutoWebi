"use client";

import { useLayoutEffect, useRef, useState } from "react";
import resultsData from "../../data/results.json";

const dayNames = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
const initialCenteredIndex = 2;

function getDisplayedDate(currentDate: Date, dayOffset: number) {
  const shiftedDate = new Date(currentDate);
  shiftedDate.setHours(0, 0, 0, 0);
  shiftedDate.setDate(shiftedDate.getDate() + dayOffset);

  const year = shiftedDate.getFullYear();
  const month = String(shiftedDate.getMonth() + 1).padStart(2, "0");
  const day = String(shiftedDate.getDate()).padStart(2, "0");

  return {
    date: `${month}/${day}`,
    dateTime: `${year}-${month}-${day}`,
    day: dayNames[shiftedDate.getDay()],
  };
}

export default function MatchResults() {
  const sliderRef = useRef<HTMLUListElement>(null);
  const [currentDate, setCurrentDate] = useState<Date | null>(null);

  useLayoutEffect(() => {
    setCurrentDate(new Date());

    const slider = sliderRef.current;

    if (slider) {
      const initialCenteredCard = slider.children.item(
        initialCenteredIndex,
      ) as HTMLElement | null;

      if (initialCenteredCard) {
        const cardCenter =
          initialCenteredCard.offsetLeft + initialCenteredCard.offsetWidth / 2;

        slider.scrollLeft = cardCenter - slider.clientWidth / 2;
      }
    }
  }, []);

  return (
    <ul
      className="mt-5 ml-[calc(50%-50vw)] flex w-screen snap-x snap-mandatory list-none gap-3 overflow-x-auto px-[max(2rem,calc((100vw-72rem)/2))] pb-4 [scroll-padding-inline:max(2rem,calc((100vw-72rem)/2))] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden max-sm:px-3 max-sm:[scroll-padding-inline:0.75rem] sm:gap-4"
      aria-label="架空の試合情報"
      ref={sliderRef}
    >
      {resultsData.results.map((result) => {
        const displayedDate = currentDate
          ? getDisplayedDate(currentDate, result.dayOffset)
          : null;

        return (
          <li
            className="w-[min(23rem,calc(100vw-4rem))] shrink-0 snap-center overflow-hidden border border-teal-200 bg-white max-sm:w-[calc(100vw-1.5rem)]"
            key={`${result.dayOffset}-${result.opponent}`}
          >
            <article>
              <header className="grid grid-cols-[5.5rem_1fr] border-b border-teal-700 bg-teal-500 text-teal-950 sm:grid-cols-[6.5rem_1fr]">
                <div className="flex flex-col items-center justify-center border-r border-teal-700 p-3 text-center sm:p-4">
                  <time
                    className="text-[1.75rem] leading-none font-black tracking-tight"
                    dateTime={displayedDate?.dateTime}
                  >
                    {displayedDate?.date ?? "--/--"}
                  </time>
                  <span className="mt-1 text-sm font-bold text-black">
                    {displayedDate?.day ?? "---"}
                  </span>
                </div>
                <div className="flex min-w-0 flex-col justify-center gap-1 px-4 py-3 sm:px-5 sm:py-4">
                  <strong className="text-base font-extrabold">
                    {result.competition}
                  </strong>
                  <span className="text-sm text-black">{result.round}</span>
                </div>
              </header>

              <div className="grid min-h-44 grid-cols-[minmax(0,1fr)_minmax(5.25rem,6.5rem)_minmax(0,1fr)] items-center gap-1 px-2 py-5 sm:gap-3 sm:px-4">
                <div className="flex min-w-0 flex-col items-center gap-3 text-center">
                  <span
                    className="flex size-11 items-center justify-center rounded-full border-2 border-teal-500 bg-teal-50 text-sm font-black text-teal-950 sm:size-14"
                    aria-hidden="true"
                  >
                    KE
                  </span>
                  <strong className="[overflow-wrap:anywhere] text-sm leading-5 font-bold">
                    FC. KabutoEbi
                  </strong>
                </div>

                <div className="flex min-w-0 flex-col items-center gap-1.5 text-center">
                  <strong className="whitespace-nowrap text-3xl leading-none font-black sm:text-4xl">
                    {result.score}
                  </strong>
                  <div className="flex w-full min-w-0 flex-col items-center gap-0.5 text-sm text-slate-500">
                    <span>{result.time}</span>
                    <span className="w-full [overflow-wrap:anywhere]">
                      {result.venue}
                    </span>
                  </div>
                  <b className="text-xs font-extrabold tracking-wider text-slate-600">
                    {result.homeAway}
                  </b>
                  {result.isScheduled && (
                    <span className="whitespace-nowrap rounded-full border border-slate-300 px-2.5 py-1 text-xs font-bold text-slate-600">
                      開催予定
                    </span>
                  )}
                </div>

                <div className="flex min-w-0 flex-col items-center gap-3 text-center">
                  <span
                    className="flex size-11 items-center justify-center rounded-full border-2 border-teal-500 bg-teal-50 text-sm font-black text-teal-950 sm:size-14"
                    aria-hidden="true"
                  >
                    {result.opponentCode}
                  </span>
                  <strong className="[overflow-wrap:anywhere] text-sm leading-5 font-bold">
                    {result.opponent}
                  </strong>
                </div>
              </div>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
