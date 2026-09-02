import { transport } from "@/lib/trip-data";
import { Reveal, RevealStagger } from "./reveal";

export function TransportSection() {
  return (
    <section id="transport" className="px-6 py-24 sm:px-10 lg:px-16">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
          Nobody drives
        </p>
        <h2 className="mt-3 max-w-lg text-4xl leading-tight font-medium tracking-tight sm:text-5xl">
          Every ride, chartered or metered.
        </h2>
        <p className="mt-3 max-w-md text-muted-foreground">
          No self-drive this trip — a chartered car with a driver for touring
          days, Goa Miles or a prepaid taxi for everything point-to-point.
        </p>
      </Reveal>

      <RevealStagger className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
        {transport.legs.map((leg) => (
          <div key={leg.route} className="rounded-3xl border border-white/10 bg-card/60 p-7">
            <h3 className="text-sm font-medium text-foreground/60">{leg.route}</h3>
            <ul className="mt-4 flex flex-col gap-4">
              {leg.options.map((o) => (
                <li key={o.mode} className="flex flex-col gap-0.5">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-sm font-medium text-foreground/85">{o.mode}</span>
                    <span className="font-mono text-xs text-primary">{o.price}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground">{o.note}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </RevealStagger>

      <Reveal delay={0.15} className="mt-10 rounded-3xl border border-dashed border-white/10 p-7">
        <h3 className="text-sm font-medium text-foreground/60">Daily touring, North &amp; South</h3>
        <ul className="mt-4 flex flex-col gap-3">
          {transport.daily.map((d) => (
            <li key={d.mode} className="flex flex-col gap-0.5 text-sm">
              <div className="flex flex-wrap items-baseline gap-x-3">
                <span className="font-medium text-foreground/85">{d.mode}</span>
                <span className="font-mono text-xs text-primary">{d.price}</span>
              </div>
              <span className="text-muted-foreground">{d.note}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
