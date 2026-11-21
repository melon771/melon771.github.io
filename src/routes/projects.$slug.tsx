import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { PROJECTS } from "@/components/portfolio/data";
import { Footer } from "@/components/portfolio/Footer";
import { ProjectVisual } from "@/components/portfolio/ProjectVisual";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const index = PROJECTS.findIndex((p) => p.slug === params.slug);
    if (index < 0) throw notFound();
    return { index };
  },
  head: ({ loaderData }) => {
    const p = loaderData ? PROJECTS[loaderData.index] : undefined;
    if (!p) return { meta: [{ title: "Project — Yash Shende" }, { name: "robots", content: "noindex" }] };
    return {
      meta: [
        { title: `${p.title} — ${p.role} | Yash Shende` },
        { name: "description", content: p.short },
        { property: "og:title", content: `${p.title} — ${p.role}` },
        { property: "og:description", content: p.short },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProjectPage,
});

const fade = {
  initial: { opacity: 0, y: 50 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
};

function ProjectPage() {
  const { index } = Route.useLoaderData();
  const p = PROJECTS[index]!;
  const next = PROJECTS[(index + 1) % PROJECTS.length]!;

  return (
    <main className="dot-grid">
      <div className="px-6 pt-8 md:px-16">
        <Link to="/" hash="projects" className="hud inline-flex items-center gap-2 rounded-full border border-primary px-5 py-2 text-xs text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2.5} /> BACK TO PROJECTS
        </Link>

        <div className="mt-14 flex items-start gap-4">
          <motion.h1
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="display-title text-[16vw] text-primary md:text-[10vw]"
          >
            {p.title}
          </motion.h1>
          <span className="display-title mt-4 text-3xl md:text-5xl">({String(index + 1).padStart(2, "0")})</span>
        </div>
        <motion.div {...fade} className="mt-6 flex flex-wrap items-center gap-3">
          <span className="display-title text-2xl md:text-3xl">{p.role}</span>
          <span className="hud rounded-full border border-border px-3 py-1 text-[10px] text-muted-foreground">{p.date}</span>
        </motion.div>
        <motion.p {...fade} className="mt-8 max-w-3xl text-lg leading-relaxed text-muted-foreground">
          {p.summary}
        </motion.p>

        <motion.div {...fade} className="mt-12 max-w-4xl overflow-hidden rounded-[28px] border border-border">
          <ProjectVisual slug={p.slug} />
        </motion.div>

        <motion.div {...fade} className="mt-14 grid gap-4 md:grid-cols-3">
          {p.impact.map((m) => (
            <div key={m.label} className="rounded-[28px] border border-border bg-card p-8">
              <p className="display-title text-6xl text-primary md:text-7xl">{m.value}</p>
              <p className="hud mt-3 text-xs text-muted-foreground">{m.label}</p>
            </div>
          ))}
        </motion.div>

        <section className="grid gap-6 border-t border-border py-16 md:grid-cols-[200px_1fr]">
          <p className="hud text-sm text-primary">01 // CHALLENGE</p>
          <motion.p {...fade} className="display-title max-w-4xl text-3xl leading-tight md:text-5xl">{p.problem}</motion.p>
        </section>

        <section className="grid gap-6 border-t border-border py-16 md:grid-cols-[200px_1fr]">
          <p className="hud text-sm text-primary">02 // HOW IT WORKS</p>
          <ol className="space-y-4">
            {p.approach.map((step, i) => (
              <motion.li
                key={step}
                {...fade}
                transition={{ ...fade.transition, delay: i * 0.08 }}
                className="flex gap-5 rounded-[24px] border border-border bg-card p-6"
              >
                <span className="display-title w-10 shrink-0 text-3xl tabular-nums text-primary">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-base leading-relaxed text-muted-foreground md:text-lg">{step}</span>
              </motion.li>
            ))}
          </ol>
        </section>

        <section className="grid gap-6 border-t border-border py-16 md:grid-cols-[200px_1fr]">
          <p className="hud text-sm text-primary">03 // STACK</p>
          <div className="flex flex-wrap gap-3">
            {p.tags.map((t) => (
              <span key={t} className="hud rounded-full border border-primary px-5 py-2 text-sm text-primary">{t}</span>
            ))}
          </div>
        </section>

        <div className="flex flex-col gap-4 border-t border-border py-16 md:flex-row md:items-center md:justify-between">
          {p.href ? (
            <a href={p.href} target="_blank" rel="noreferrer" className="inline-flex w-fit items-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-bold text-primary-foreground transition-transform hover:scale-105">
              VIEW CODE ON GITHUB <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
            </a>
          ) : (
            <span />
          )}
          <Link to="/projects/$slug" params={{ slug: next.slug }} className="group text-right">
            <span className="hud inline-flex items-center gap-1 text-xs text-muted-foreground">NEXT PROJECT <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.5} /></span>
            <span className="display-title block text-4xl transition-colors group-hover:text-primary md:text-6xl">{next.title}</span>
          </Link>
        </div>
      </div>
      <Footer compact />
    </main>
  );
}
