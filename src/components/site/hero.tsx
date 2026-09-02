"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Countdown } from "./countdown";

export function Hero() {
  const reduce = useReducedMotion();
  const fadeUp = (delay: number) => ({
    initial: reduce ? {} : { opacity: 0, y: 24, filter: "blur(6px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <section
      id="top"
      className="grid min-h-[100dvh] grid-cols-1 items-center gap-10 px-6 pt-20 pb-16 sm:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-16"
    >
      <div className="mx-auto flex w-full max-w-xl flex-col gap-6 lg:mx-0">
        <motion.p
          {...fadeUp(0)}
          className="font-mono text-xs uppercase tracking-[0.2em] text-primary"
        >
          4 people · 11 days · north → south
        </motion.p>

        <motion.h1
          {...fadeUp(0.08)}
          className="text-5xl leading-[0.98] font-medium tracking-tight text-balance sm:text-6xl lg:text-7xl"
        >
          Land north.
          <br />
          Leave south.
        </motion.h1>

        <motion.p {...fadeUp(0.16)} className="max-w-md text-lg leading-relaxed text-muted-foreground">
          Eleven days, four people, chartered cars down the coast — forts,
          hidden beaches, three work days in the south.
        </motion.p>

        <motion.div {...fadeUp(0.24)} className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="#itinerary"
            className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-transform active:scale-[0.98]"
          >
            See the itinerary
          </a>
          <a
            href="#packing"
            className="rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-foreground/85 transition-colors hover:bg-white/5"
          >
            Packing list
          </a>
        </motion.div>

        <motion.div {...fadeUp(0.32)} className="pt-4">
          <Countdown />
        </motion.div>
      </div>

      <motion.div
        initial={reduce ? {} : { opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        className="relative aspect-4/5 w-full overflow-hidden rounded-[2rem] ring-1 ring-white/10 lg:aspect-[3/4]"
      >
        <Image
          src="https://picsum.photos/seed/goa-coast-sunset/900/1200"
          alt="Goan coastline at sunset"
          fill
          priority
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/40 via-transparent to-transparent" />
      </motion.div>
    </section>
  );
}
