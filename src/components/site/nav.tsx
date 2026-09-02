"use client";

import { useState } from "react";
import { motion } from "motion/react";

const links = [
  { href: "#itinerary", label: "Itinerary" },
  { href: "#transport", label: "Transport" },
  { href: "#stays", label: "Stays" },
  { href: "#food", label: "Food" },
  { href: "#activities", label: "Activities" },
  { href: "#packing", label: "Packing" },
  { href: "#weather", label: "Weather" },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="sticky top-4 z-40 mx-auto w-[calc(100%-2rem)] max-w-3xl"
    >
      <div className="flex h-12 items-center justify-between gap-2 rounded-full border border-white/10 bg-card/80 px-4 backdrop-blur-xl">
        <a href="#top" className="shrink-0 text-sm font-medium tracking-tight">
          Goa · Sep
        </a>
        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex size-8 shrink-0 items-center justify-center rounded-full text-foreground/70 hover:bg-white/5 hover:text-foreground md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <div className="relative flex size-4 flex-col items-center justify-center">
            <span
              className={`absolute h-px w-4 bg-current transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-1"}`}
            />
            <span
              className={`absolute h-px w-4 bg-current transition-opacity duration-300 ${open ? "opacity-0" : "opacity-100"}`}
            />
            <span
              className={`absolute h-px w-4 bg-current transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-1"}`}
            />
          </div>
        </button>
      </div>

      {open && (
        <motion.nav
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="mt-2 flex flex-col gap-1 rounded-3xl border border-white/10 bg-card/95 p-2 backdrop-blur-xl md:hidden"
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-2xl px-4 py-2.5 text-sm text-foreground/80 hover:bg-white/5"
            >
              {l.label}
            </a>
          ))}
        </motion.nav>
      )}
    </motion.header>
  );
}
