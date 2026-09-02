"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { days, flags } from "@/lib/trip-data";
import { Reveal } from "./reveal";

export function ItinerarySection() {
  const [active, setActive] = useState(String(days[0].day));

  return (
    <section id="itinerary" className="px-6 py-24 sm:px-10 lg:px-16">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
          Minute to minute
        </p>
        <h2 className="mt-3 max-w-lg text-4xl leading-tight font-medium tracking-tight sm:text-5xl">
          Eleven days, laid out.
        </h2>
      </Reveal>

      <Reveal delay={0.1} className="mt-10">
        <Tabs value={active} onValueChange={(v) => setActive(String(v))}>
          <TabsList
            variant="line"
            className="!h-auto w-full flex-wrap justify-start gap-1 overflow-x-auto border-b border-white/10 pb-0"
          >
            {days.map((d) => (
              <TabsTrigger
                key={d.day}
                value={String(d.day)}
                className="!h-auto flex-none flex-col items-start gap-0.5 rounded-t-lg px-4 py-3 text-left data-active:bg-white/5"
              >
                <span className="text-xs text-muted-foreground">{d.weekday} · {d.date}</span>
                <span className="text-sm font-medium">Day {d.day}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {days.map((d) => (
            <TabsContent key={d.day} value={String(d.day)} className="pt-8">
              {active === String(d.day) && <DayView day={d} />}
            </TabsContent>
          ))}
        </Tabs>
      </Reveal>

      <Reveal delay={0.15} className="mt-16">
        <details className="group rounded-2xl border border-white/10 bg-card/50 p-5">
          <summary className="cursor-pointer list-none text-sm font-medium text-foreground/85">
            Assumptions &amp; season flags — read before booking anything
          </summary>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm leading-relaxed text-muted-foreground">
            {flags.map((f) => (
              <li key={f} className="flex gap-2.5">
                <span className="mt-2 size-1 shrink-0 rounded-full bg-primary" />
                {f}
              </li>
            ))}
          </ul>
        </details>
      </Reveal>
    </section>
  );
}

function DayView({ day }: { day: (typeof days)[number] }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={day.day}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="mb-8 flex flex-wrap items-baseline gap-3">
          <Badge variant="outline" className="border-primary/30 text-primary">
            {day.tag}
          </Badge>
          <h3 className="text-2xl font-medium tracking-tight">{day.title}</h3>
        </div>

        <ol className="relative flex flex-col gap-6 border-l border-white/10 pl-6">
          {day.blocks.map((b, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              <span className="absolute top-1.5 -left-[1.65rem] size-2 rounded-full bg-primary" />
              <span className="font-mono text-xs text-primary">{b.time}</span>
              <p className="mt-1 text-sm leading-relaxed text-foreground/85">{b.text}</p>
            </motion.li>
          ))}
        </ol>
      </motion.div>
    </AnimatePresence>
  );
}
