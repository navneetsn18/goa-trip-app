import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { stays } from "@/lib/trip-data";
import { Reveal, RevealStagger } from "./reveal";

export function StaysSection() {
  return (
    <section id="stays" className="px-6 py-24 sm:px-10 lg:px-16">
      <Reveal>
        <h2 className="max-w-lg text-4xl leading-tight font-medium tracking-tight sm:text-5xl">
          Two stays, one swap.
        </h2>
        <p className="mt-3 max-w-md text-muted-foreground">
          Everyone repacks once, at the airport-drop pivot on the 22nd.
        </p>
      </Reveal>

      <RevealStagger className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
        {stays.map((s) => (
          <Card key={s.name} className="h-full rounded-3xl border-white/10 bg-card/60 py-8">
            <CardHeader className="gap-3 px-8">
              <span className="font-mono text-xs text-muted-foreground">{s.nights}</span>
              <CardTitle className="text-2xl leading-snug font-medium">{s.name}</CardTitle>
              <span className="text-sm text-primary">{s.area}</span>
            </CardHeader>
            <CardContent className="flex flex-col gap-4 px-8">
              <p className="text-sm leading-relaxed text-foreground/80">{s.why}</p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                <span className="text-foreground/60">Alt: </span>
                {s.alt}
              </p>
            </CardContent>
          </Card>
        ))}
      </RevealStagger>
    </section>
  );
}
