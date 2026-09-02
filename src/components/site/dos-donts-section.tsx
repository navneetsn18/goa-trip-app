import { dosDonts } from "@/lib/trip-data";
import { Reveal } from "./reveal";

export function DosDontsSection() {
  return (
    <section id="dos-donts" className="px-6 py-24 sm:px-10 lg:px-16">
      <Reveal>
        <h2 className="max-w-lg text-4xl leading-tight font-medium tracking-tight sm:text-5xl">
          Ground rules.
        </h2>
      </Reveal>

      <Reveal delay={0.1} className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-0 sm:divide-x sm:divide-white/10">
        <div className="sm:pr-10">
          <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Do</h3>
          <ul className="mt-5 flex flex-col gap-4">
            {dosDonts.dos.map((d) => (
              <li key={d} className="flex gap-3 text-sm leading-relaxed text-foreground/85">
                <span className="mt-2 size-1 shrink-0 rounded-full bg-primary" />
                {d}
              </li>
            ))}
          </ul>
        </div>
        <div className="sm:pl-10">
          <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Don&rsquo;t</h3>
          <ul className="mt-5 flex flex-col gap-4">
            {dosDonts.donts.map((d) => (
              <li key={d} className="flex gap-3 text-sm leading-relaxed text-foreground/85">
                <span className="mt-2 size-1 shrink-0 rounded-full bg-white/25" />
                {d}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
