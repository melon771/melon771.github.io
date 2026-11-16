import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { PROJECTS } from "./data";

const THEMES = [
  { card: "bg-card text-foreground", sub: "text-muted-foreground", tag: "border-border" },
  { card: "bg-forest text-foreground", sub: "text-foreground/70", tag: "border-foreground/30" },
  { card: "bg-lime text-ink", sub: "text-ink/70", tag: "border-ink/30" },
  { card: "bg-primary text-ink", sub: "text-ink/70", tag: "border-ink/30" },
  { card: "bg-secondary text-ink", sub: "text-ink/75", tag: "border-ink/30" },
  { card: "bg-muted text-foreground", sub: "text-muted-foreground", tag: "border-border" },
];

function Mockup({ i }: { i: number }) {
  return (
    <div className="h-full rounded-2xl bg-ink/80 p-4">
      <div className="h-full rotate-[-3deg] rounded-xl border border-border bg-background p-4 shadow-2xl transition-transform duration-500 group-hover:rotate-0 group-hover:scale-[1.03]">
        <div className="mb-3 flex items-center gap-1.5">
          {[0, 1, 2].map((d) => <span key={d} className="h-2.5 w-2.5 rounded-full bg-muted" />)}
          <span className="hud ml-auto text-[9px] text-primary">LIVE ●</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {["EVENTS/S", "P99 MS", "ACCURACY"].map((k, j) => (
            <div key={k} className="rounded-lg bg-muted p-2">
              <p className="hud text-[8px] text-muted-foreground">{k}</p>
              <p className="display-title text-2xl text-primary">{[`${50 + i * 7}K`, (0.4 + i / 10).toFixed(1), `${95 - i}%`][j]}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 flex h-28 items-end gap-1">
          {Array.from({ length: 28 }).map((_, k) => (
            <span key={k} className={`flex-1 rounded-sm ${k % 6 === i % 6 ? "bg-accent" : "bg-primary/70"}`} style={{ height: `${20 + ((k * 37 + i * 13) % 75)}%` }} />
          ))}
        </div>
      </div>
    </div>
  );
}

function Marquee() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);
  const tape = useTransform(scrollYProgress, [0, 1], ["-20%", "10%"]);
  return (
    <div ref={ref} className="relative overflow-hidden py-[11vw]">
      <motion.div style={{ x: tape }} className="caution absolute left-0 top-6 h-8 w-[140%] -rotate-3" />
      <motion.div style={{ x }} className="display-title flex whitespace-nowrap text-[28vw] md:text-[19vw]">
        {Array.from({ length: 4 }).map((_, i) => (
          <span key={i} className="display-tall flex items-center gap-[4vw] pr-[4vw]">
            Projects <span className="text-primary">✦</span> Experience <span className="text-primary">✦</span>
          </span>
        ))}
      </motion.div>
      <motion.div style={{ x: useTransform(tape, (v) => v.replace("-", "")) }} className="caution absolute bottom-6 left-[-20%] h-8 w-[140%] rotate-2" />
    </div>
  );
}

const FEATURED = PROJECTS.filter((p) => p.featured);
const MORE = PROJECTS.filter((p) => !p.featured);

function MoreWork() {
  return (
    <div className="mx-auto mt-16 max-w-7xl px-3 md:px-8">
      <div className="flex items-end justify-between gap-4 border-b border-border pb-6">
        <h3 className="display-title text-5xl md:text-7xl">
          More <span className="text-primary">work</span>
        </h3>
        <p className="hud text-xs text-muted-foreground">{MORE.length} more · experience & builds</p>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {MORE.map((p, i) => (
          <motion.article
            key={p.slug}
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="group relative flex flex-col rounded-[28px] border border-border bg-card p-7 transition-colors hover:border-primary"
          >
            <Link to="/projects/$slug" params={{ slug: p.slug }} className="absolute inset-0 z-10 rounded-[28px]" aria-label={`Read more about ${p.title}`} />
            <div className="flex items-start justify-between gap-3">
              <p className="hud text-[10px] text-primary">{p.role}</p>
              <span className="text-xl text-primary transition-transform group-hover:rotate-45">↗</span>
            </div>
            <h4 className="display-title mt-4 text-3xl md:text-4xl">{p.title}</h4>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.short}</p>
            <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
              {p.tags.slice(0, 3).map((tg) => (
                <span key={tg} className="hud rounded-full border border-border px-3 py-1 text-[10px]">{tg}</span>
              ))}
              {p.href && (
                <a href={p.href} target="_blank" rel="noreferrer" className="hud relative z-20 ml-auto text-[10px] text-muted-foreground underline-offset-4 hover:text-primary hover:underline">
                  CODE ↗
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="bg-background pb-24 pt-16">
      <Marquee />
      <div className="mt-8 px-3 md:px-8">
        {FEATURED.map((p, i) => {
          const t = THEMES[i % THEMES.length]!;
          return (
            <div key={p.title} className="sticky" style={{ top: `${80 + i * 14}px` }}>
              <motion.article
                initial={{ y: 80, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7 }}
                className={`group relative mb-10 cursor-pointer transition-transform duration-500 hover:-translate-y-1 grid min-h-[78vh] gap-8 rounded-[36px] p-8 shadow-2xl md:grid-cols-[1fr_1.2fr] md:p-12 ${t.card}`}
              >
                <Link
                  to="/projects/$slug"
                  params={{ slug: p.slug }}
                  className="absolute inset-0 z-10 rounded-[36px]"
                  aria-label={`Read more about ${p.title}`}
                />
                <span
                  className="pointer-events-none absolute right-6 top-6 z-20 flex items-center gap-1 rounded-full border border-current bg-background py-1 pl-4 pr-1 text-sm font-semibold text-foreground"
                >
                  READ MORE <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:rotate-45">↗</span>
                </span>
                <div className="flex flex-col">
                  <div className="flex items-start gap-3">
                    <h3 className="display-title max-w-md text-5xl md:text-7xl">{p.title}</h3>
                    <span className="display-title text-3xl">({String(i + 1).padStart(2, "0")})</span>
                  </div>
                  <p className="hud mt-4 text-xs font-semibold">{p.role}</p>
                  <p className={`mt-8 max-w-md text-sm leading-relaxed ${t.sub}`}>{p.short}</p>
                  <div className="mt-auto flex flex-wrap gap-2 pt-8">
                    {[...p.tags, p.date].map((tg) => (
                      <span key={tg} className={`hud rounded-full border px-3 py-1 text-[10px] ${t.tag}`}>{tg}</span>
                    ))}
                  </div>
                </div>
                <div className="min-h-[320px] md:mt-12">
                  <Mockup i={i} />
                </div>
              </motion.article>
            </div>
          );
        })}
      </div>
      <MoreWork />
    </section>
  );
}
