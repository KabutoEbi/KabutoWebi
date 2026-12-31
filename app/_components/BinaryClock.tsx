"use client";

import { useEffect, useState } from "react";
import { TbClock } from "react-icons/tb";

const bits = [32, 16, 8, 4, 2, 1];

function ClockRow({ label, value }: { label: string; value: number }) {
  return (
    <span className="clock-row" aria-hidden="true">
      {label}
      {bits.map(bit => (
        <span key={bit} className={value & bit ? "clock-dot lit" : "clock-dot"} />
      ))}
    </span>
  );
}

export default function BinaryClock() {
  const [expanded, setExpanded] = useState(true);
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    if (!expanded) return;

    const tick = () => setNow(new Date());
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [expanded]);

  return (
    <button
      type="button"
      className="binary-clock"
      aria-expanded={expanded}
      aria-label={expanded ? "2進数時計を非表示にする" : "2進数時計を表示する"}
      aria-description={expanded ? now?.toLocaleTimeString("ja-JP") : undefined}
      onClick={() => setExpanded(!expanded)}
    >
      {expanded && now ? (
        <>
          <ClockRow label="H" value={now.getHours()} />
          <ClockRow label="M" value={now.getMinutes()} />
          <ClockRow label="S" value={now.getSeconds()} />
        </>
      ) : (
        <TbClock size={21} aria-hidden="true" />
      )}
    </button>
  );
}
