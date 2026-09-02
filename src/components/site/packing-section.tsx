"use client";

import { useEffect, useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { packing } from "@/lib/trip-data";
import { Reveal } from "./reveal";

const STORAGE_KEY = "goa-trip-packing-v1";
const allItems = packing.flatMap((c) => c.items);

export function PackingSection() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    // Read persisted state after mount, not in the initializer, so the
    // server-rendered (empty) HTML matches the client's first paint —
    // localStorage is only ever correct post-hydration.
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydrate from localStorage, see comment above
      if (raw) setChecked(JSON.parse(raw));
    } catch {
      // localStorage unavailable — packing list just won't remember state
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
    } catch {
      // ignore — private browsing / blocked storage
    }
  }, [checked, hydrated]);

  const packedCount = allItems.filter((i) => checked[i]).length;
  const pct = Math.round((packedCount / allItems.length) * 100);

  return (
    <section id="packing" className="px-6 py-24 sm:px-10 lg:px-16">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="max-w-lg text-4xl leading-tight font-medium tracking-tight sm:text-5xl">
              Pack once, check it off.
            </h2>
            <p className="mt-3 text-muted-foreground">
              Saved on this device — tick as you pack.
            </p>
          </div>
          <div className="w-full max-w-xs shrink-0 sm:w-56">
            <div className="mb-2 flex justify-between font-mono text-xs text-muted-foreground">
              <span>{packedCount}/{allItems.length}</span>
              <span>{pct}%</span>
            </div>
            <Progress value={pct} />
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.1} className="mt-10 grid grid-cols-1 gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
        {packing.map((cat) => (
          <div key={cat.category}>
            <h3 className="text-sm font-medium text-foreground/60">{cat.category}</h3>
            <ul className="mt-3 flex flex-col gap-2.5">
              {cat.items.map((item) => (
                <li key={item}>
                  <label className="group flex cursor-pointer items-start gap-3 py-0.5">
                    <Checkbox
                      checked={!!checked[item]}
                      onCheckedChange={(v) => setChecked((prev) => ({ ...prev, [item]: v === true }))}
                      className="mt-0.5"
                    />
                    <span
                      className={`text-sm leading-snug transition-colors ${checked[item] ? "text-muted-foreground line-through" : "text-foreground/85"}`}
                    >
                      {item}
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
