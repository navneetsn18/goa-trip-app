import { weather } from "@/lib/trip-data";
import { Reveal } from "./reveal";

export function WeatherSection() {
  return (
    <section id="weather" className="px-6 py-24 sm:px-10 lg:px-16">
      <Reveal>
        <h2 className="max-w-lg text-4xl leading-tight font-medium tracking-tight sm:text-5xl">
          19–29 Sep, on paper.
        </h2>
        <p className="mt-3 max-w-md text-muted-foreground">
          Climate averages, not a forecast — nothing this far out is
          reliable. Recheck a 10-day forecast about a week before flying.
        </p>
      </Reveal>

      <Reveal delay={0.1} className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {weather.stats.map((w) => (
          <div key={w.label} className="rounded-3xl border border-white/10 bg-card/60 p-6">
            <p className="font-mono text-xs uppercase tracking-wide text-muted-foreground">
              {w.label}
            </p>
            <p className="mt-3 font-mono text-2xl text-foreground">{w.value}</p>
          </div>
        ))}
      </Reveal>

      <Reveal delay={0.16} className="mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        {weather.rain}
      </Reveal>
    </section>
  );
}
