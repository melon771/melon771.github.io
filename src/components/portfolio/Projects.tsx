import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { PROJECTS } from "./data";
import { ProjectVisual } from "./ProjectVisual";
import { ArrowUpRight } from "lucide-react";

const THEMES = [
  { card: "bg-card text-foreground", sub: "text-muted-foreground", tag: "border-border" },
  { card: "bg-forest text-foreground", sub: "text-foreground/70", tag: "border-foreground/30" },
  { card: "bg-lime text-ink", sub: "text-ink/70", tag: "border-ink/30" },
  { card: "bg-primary text-ink", sub: "text-ink/70", tag: "border-ink/30" },
  { card: "bg-secondary text-ink", sub: "text-ink/75", tag: "border-ink/30" },
  { card: "bg-muted text-foreground", sub: "text-muted-foreground", tag: "border-border" },
];

function Mockup({ slug }: { slug: string }) {
  return (
    <div className="flex h-full items-center rounded-2xl bg-ink/80 p-4">
      <div className="w-full rotate-[-3deg] overflow-hidden rounded-xl border border-border bg-background shadow-2xl transition-transform duration-500 group-hover:rotate-0 group-hover:scale-[1.03]">
        <ProjectVisual slug={slug} variant="card" />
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
const INTERNSHIPS = PROJECTS.filter((p) => !p.featured && p.internship);
const MORE = PROJECTS.filter((p) => !p.featured && !p.internship);

function WorkGrid({ items, lead, accent, note }: { items: typeof PROJECTS; lead: string; accent: string; note: string }) {
  return (
    <div className="mx-auto mt-16 max-w-7xl px-3 md:px-8">
      <div className="flex items-end justify-between gap-4 border-b border-border pb-6">
        <h3 className="display-title text-5xl md:text-7xl">
          {lead} <span className="text-primary">{accent}</span>
        </h3>
        <p className="hud text-xs text-muted-foreground">{note}</p>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p, i) => (
          <motion.article
            key={p.slug}
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="group relative flex flex-col rounded-[28px] border border-border bg-card p-7 transition-colors hover:border-primary"
          >
            <Link to="/projects/$slug" params={{ slug: p.slug }} className="absolute inset-0 z-10 rounded-[28px]" aria-label={`Read more about ${p.title}`} />
            <div className="-mx-2 -mt-2 mb-6 overflow-hidden rounded-2xl border border-border transition-transform duration-500 group-hover:scale-[1.02]">
              <ProjectVisual slug={p.slug} variant="card" />
            </div>
            <div className="flex items-start justify-between gap-3">
              <p className="hud text-[10px] text-primary">{p.role}</p>
              <span className="text-primary transition-transform group-hover:rotate-45"><ArrowUpRight className="h-5 w-5" strokeWidth={2.5} /></span>
            </div>
            <h4 className="display-title mt-4 text-3xl md:text-4xl">{p.title}</h4>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.short}</p>
            <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
              {p.tags.slice(0, 3).map((tg) => (
                <span key={tg} className="hud rounded-full border border-border px-3 py-1 text-[10px]">{tg}</span>
              ))}
              {p.href && (
                <a href={p.href} target="_blank" rel="noreferrer" className="hud relative z-20 ml-auto inline-flex items-center gap-1 text-[10px] text-muted-foreground underline-offset-4 hover:text-primary hover:underline">
                  CODE <ArrowUpRight className="h-3 w-3" strokeWidth={2.5} />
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
                  READ MORE <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:rotate-45"><ArrowUpRight className="h-4 w-4" strokeWidth={2.5} /></span>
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
                  <Mockup slug={p.slug} />
                </div>
              </motion.article>
            </div>
          );
        })}
      </div>
      <WorkGrid items={INTERNSHIPS} lead="Professional" accent="experience" note={`${INTERNSHIPS.length} roles · research & industry`} />
      <WorkGrid items={MORE} lead="More" accent="work" note={`${MORE.length} more · experience & builds`} />
    </section>
  );
}
