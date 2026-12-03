"use client";

import { useEffect, useState } from "react";

/** Live local time in the given time zone, updated every 30 seconds. */
export function LocalClock({ timeZone, label }: { timeZone: string; label: string }) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", minute: "2-digit" });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, [timeZone]);

  return (
    <span className="caption-4 font-mono" aria-label={label}>
      {time}
    </span>
  );
}
