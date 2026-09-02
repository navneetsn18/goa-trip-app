"use client";

import { useEffect, useState } from "react";
import { trip } from "@/lib/trip-data";

type Status =
  | { phase: "before"; day: number; hr: number; min: number; sec: number }
  | { phase: "during" }
  | { phase: "after" };

function computeStatus(): Status {
  const now = Date.now();
  const start = new Date(trip.start).getTime();
  const end = new Date(trip.end).getTime();

  if (now < start) {
    const diff = start - now;
    return {
      phase: "before",
      day: Math.floor(diff / 86400000),
      hr: Math.floor((diff % 86400000) / 3600000),
      min: Math.floor((diff % 3600000) / 60000),
      sec: Math.floor((diff % 60000) / 1000),
    };
  }
  return now < end ? { phase: "during" } : { phase: "after" };
}

export function Countdown() {
  // null until the first tick — keeps server and initial client render identical.
  const [status, setStatus] = useState<Status | null>(null);

  useEffect(() => {
    const id = setInterval(() => setStatus(computeStatus()), 1000);
    return () => clearInterval(id);
  }, []);

  if (!status) return <div className="h-8" aria-hidden />;

  if (status.phase === "during") {
    return (
      <p className="font-mono text-sm text-muted-foreground">
        Wheels down — you&rsquo;re in Goa.
      </p>
    );
  }
  if (status.phase === "after") {
    return (
      <p className="font-mono text-sm text-muted-foreground">
        Trip&rsquo;s done. Feni tasting was worth it.
      </p>
    );
  }

  const units: [number, string][] = [
    [status.day, "d"],
    [status.hr, "h"],
    [status.min, "m"],
    [status.sec, "s"],
  ];

  return (
    <div className="flex items-baseline gap-3 font-mono text-2xl tracking-tight text-foreground sm:text-3xl">
      {units.map(([value, unit]) => (
        <span key={unit} className="tabular-nums">
          {String(value).padStart(2, "0")}
          <span className="ml-0.5 text-sm text-muted-foreground">{unit}</span>
        </span>
      ))}
    </div>
  );
}
