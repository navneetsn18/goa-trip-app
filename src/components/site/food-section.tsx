import { food } from "@/lib/trip-data";
import { Reveal } from "./reveal";

function FoodList({ title, items }: { title: string; items: typeof food.north }) {
  return (
    <div>
      <h3 className="text-sm font-medium text-foreground/60">{title}</h3>
      <ul className="mt-4 flex flex-col divide-y divide-white/10">
        {items.map((f) => (
          <li key={f.spot} className="flex flex-col gap-0.5 py-3.5 sm:flex-row sm:items-baseline sm:gap-4">
            <span className="w-28 shrink-0 font-mono text-xs text-primary">{f.meal}</span>
            <span className="font-medium">{f.spot}</span>
            <span className="text-sm text-muted-foreground">{f.note}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function FoodSection() {
  return (
    <section id="food" className="px-6 py-24 sm:px-10 lg:px-16">
      <Reveal>
        <h2 className="max-w-lg text-4xl leading-tight font-medium tracking-tight sm:text-5xl">
          Eat like it&rsquo;s the plan, not an afterthought.
        </h2>
      </Reveal>

      <Reveal delay={0.1} className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-2">
        <FoodList title="North Goa" items={food.north} />
        <FoodList title="South Goa" items={food.south} />
      </Reveal>

      <Reveal delay={0.18} className="mt-14 rounded-3xl border border-white/10 bg-card/50 p-8">
        <h3 className="text-sm font-medium text-foreground/60">Make sure you try</h3>
        <div className="mt-4 flex flex-wrap gap-2">
          {food.dishes.map((d) => (
            <span
              key={d}
              className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-sm text-foreground/85"
            >
              {d}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
