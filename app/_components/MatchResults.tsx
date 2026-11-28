"use client";

import { useLayoutEffect, useRef, useState } from "react";
import resultsData from "../../data/results.json";

const millisecondsPerDay = 24 * 60 * 60 * 1000;
const dayNames = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
const initialCenteredIndex = 2;

function parseDate(dateText: string) {
  const [year, month, day] = dateText.split("-").map(Number);

  return { day, month, year };
}

function getDaysFromReference(currentDate: Date) {
  const referenceDate = parseDate(resultsData.referenceDate);
  const referenceTime = Date.UTC(
    referenceDate.year,
    referenceDate.month - 1,
    referenceDate.day,
  );
  const currentTime = Date.UTC(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    currentDate.getDate(),
  );

  return Math.round((currentTime - referenceTime) / millisecondsPerDay);
}

function shiftDate(dateText: string, days: number) {
  const originalDate = parseDate(dateText);
  const shiftedDate = new Date(
    Date.UTC(
      originalDate.year,
      originalDate.month - 1,
      originalDate.day + days,
    ),
  );
  const year = shiftedDate.getUTCFullYear();
  const month = String(shiftedDate.getUTCMonth() + 1).padStart(2, "0");
  const day = String(shiftedDate.getUTCDate()).padStart(2, "0");

  return {
    date: `${month}/${day}`,
    dateTime: `${year}-${month}-${day}`,
    day: dayNames[shiftedDate.getUTCDay()],
  };
}

export default function MatchResults() {
  const sliderRef = useRef<HTMLUListElement>(null);
  const [daysFromReference, setDaysFromReference] = useState(0);

  useLayoutEffect(() => {
    setDaysFromReference(getDaysFromReference(new Date()));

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
      className="result-slider mt-5 flex snap-x snap-mandatory list-none gap-4 overflow-x-auto pb-4"
      aria-label="架空の試合情報"
      ref={sliderRef}
    >
      {resultsData.results.map((result) => {
        const displayedDate = shiftDate(
          resultsData.referenceDate,
          daysFromReference + result.dayOffset,
        );

        return (
          <li
            className="w-[min(24rem,calc(100vw-4rem))] shrink-0 snap-center overflow-hidden rounded-2xl border border-slate-200 bg-white max-sm:w-[calc(100vw-3rem)]"
            key={`${result.dayOffset}-${result.opponent}`}
          >
            <article>
              <header className="grid grid-cols-[6.5rem_1fr] border-b border-slate-200 bg-slate-50">
                <div className="flex flex-col items-center justify-center border-r border-slate-200 p-4 text-center">
                  <time
                    className="text-[1.75rem] leading-none font-black tracking-tight"
                    dateTime={displayedDate.dateTime}
                  >
                    {displayedDate.date}
                  </time>
                  <span className="mt-1 text-sm font-bold text-slate-500">
                    {displayedDate.day}
                  </span>
                </div>
                <div className="flex flex-col justify-center gap-1 px-5 py-4">
                  <strong className="text-base font-extrabold">
                    {result.competition}
                  </strong>
                  <span className="text-sm text-slate-500">{result.round}</span>
                </div>
              </header>

              <div className="grid min-h-44 grid-cols-[minmax(0,1fr)_minmax(6rem,7rem)_minmax(0,1fr)] items-center gap-2 px-3 py-5 sm:gap-4 sm:px-4">
                <div className="flex min-w-0 flex-col items-center gap-3 text-center">
                  <span
                    className="flex size-12 items-center justify-center rounded-full border-2 border-slate-200 bg-slate-50 text-sm font-black sm:size-14"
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
                    className="flex size-12 items-center justify-center rounded-full border-2 border-slate-200 bg-slate-50 text-sm font-black sm:size-14"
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
