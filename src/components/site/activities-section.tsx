import { activities, skipped } from "@/lib/trip-data";
import { Reveal, RevealStagger } from "./reveal";

export function ActivitiesSection() {
  return (
    <section id="activities" className="px-6 py-24 sm:px-10 lg:px-16">
      <Reveal>
        <h2 className="max-w-lg text-4xl leading-tight font-medium tracking-tight sm:text-5xl">
          What&rsquo;s actually running in September.
        </h2>
      </Reveal>

      <RevealStagger className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {activities.map((a, i) => {
          const big = i === 0;
          return (
            <div
              key={a.title}
              className={`rounded-3xl border border-white/10 bg-card/60 p-7 ${big ? "sm:col-span-2" : ""}`}
            >
              <h3 className={`font-medium tracking-tight ${big ? "text-2xl" : "text-lg"}`}>{a.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{a.note}</p>
            </div>
          );
        })}
      </RevealStagger>

      <Reveal delay={0.15} className="mt-10 rounded-3xl border border-dashed border-white/10 p-7">
        <h3 className="text-sm font-medium text-foreground/60">Skipped, and why</h3>
        <ul className="mt-4 flex flex-col gap-3">
          {skipped.map((s) => (
            <li key={s.title} className="flex flex-wrap items-baseline gap-x-3 text-sm">
              <span className="font-medium text-foreground/85">{s.title}</span>
              <span className="text-muted-foreground">— {s.reason}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
