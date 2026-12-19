"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import resultsData from "../../data/results.json";

const dayNames = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
const fixtures = resultsData.results;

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
  const [firstIndex, setFirstIndex] = useState(Math.max(0, fixtures.map((match) => match.isScheduled).lastIndexOf(false) - 1));
  const [today, setToday] = useState<Date | null>(null);
  const [visibleCount, setVisibleCount] = useState(3);
  const lastStart = Math.max(0, fixtures.length - visibleCount);
  const first = Math.min(firstIndex, lastStart);

  useEffect(() => {
    setToday(new Date());
    const phone = window.matchMedia("(max-width: 639px)");
    const tablet = window.matchMedia("(max-width: 800px)");
    function updateCount() {
      setVisibleCount(phone.matches ? 1 : tablet.matches ? 2 : 3);
    }
    updateCount();
    phone.addEventListener("change", updateCount);
    tablet.addEventListener("change", updateCount);
    return () => {
      phone.removeEventListener("change", updateCount);
      tablet.removeEventListener("change", updateCount);
    };
  }, []);

  function move(step: number) {
    setFirstIndex(Math.max(0, Math.min(first + step, lastStart)));
  }

  return (
    <section aria-labelledby="matches-title">
      <div className="section-heading">
        <div><p className="section-label">試合情報</p><h2 id="matches-title">MATCH CENTER</h2></div>
        <div className="match-controls">
          <button aria-label="前の試合" disabled={first === 0} onClick={() => move(-1)}>←</button>
          <button aria-label="次の試合" disabled={first === lastStart} onClick={() => move(1)}>→</button>
        </div>
      </div>
      <div className="match-grid" aria-live="polite" aria-label="架空の試合情報">
        {fixtures.slice(first, first + visibleCount).map((match) => {
          const date = today && getDisplayedDate(today, match.dayOffset);
          return (
            <article className="match-card" key={match.dayOffset}>
              <div className="match-top"><span className={match.isScheduled ? "status upcoming" : "status"}>{match.isScheduled ? "UPCOMING" : "FULL TIME"}</span><span>{match.homeAway}</span></div>
              <h3>{match.competition} <small>/ {match.round}</small></h3>
              <time dateTime={date?.dateTime}>{date?.date ?? "--/--"} {date?.day} · {match.time}</time>
              <div className="scoreboard">
                <div><Image src="/images/emblem.png" width={40} height={48} alt="" /><b>FC. KabutoEbi</b></div>
                <strong>{match.score}</strong>
                <div><span className={'opponent opponent-' + match.opponentCode}>{match.opponentCode}</span><b>{match.opponent}</b></div>
              </div>
              <p className="venue"><span aria-hidden="true">⌖</span> {match.venue}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
