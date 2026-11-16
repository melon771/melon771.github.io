import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { STACK } from "@/components/portfolio/data";
import { Footer } from "@/components/portfolio/Footer";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Yash Shende — IIT Bombay, Incoming SDE Intern @ InMobi" },
      { name: "description", content: "Academic journey, work, research interests and tech stack of Yash Shende." },
      { property: "og:title", content: "About Yash Shende" },
      { property: "og:description", content: "IIT Bombay junior, incoming SDE intern at InMobi, building agentic AI and low-latency systems." },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function Block({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="grid gap-6 border-t border-border py-16 md:grid-cols-[200px_1fr]"
    >
      <p className="hud text-sm text-primary">{n} //</p>
      <div>
        <h2 className="display-title text-5xl md:text-7xl">{title}</h2>
        <div className="mt-6 max-w-3xl space-y-4 text-lg text-muted-foreground">{children}</div>
      </div>
    </motion.section>
  );
}

function About() {
  return (
    <main className="dot-grid">
      <div className="px-6 pt-8 md:px-16">
        <Link to="/" className="hud inline-flex items-center gap-2 rounded-full border border-primary px-5 py-2 text-xs text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
          ← BACK TO DASHBOARD
        </Link>
        <motion.h1
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="display-title mt-12 flex h-[26vw] items-center justify-center whitespace-nowrap text-[19vw] text-primary"
        >
          <span className="display-tall inline-block">About</span>
        </motion.h1>
        <Block n="01" title="College & Academic Journey">
          <p>Junior at <b className="text-foreground">IIT Bombay</b>, B.Tech in Chemical Engineering with a Minor in Artificial Intelligence & Data Science from the Centre for Machine Intelligence & Data Science (C-MInDS).</p>
        </Block>
        <Block n="02" title="Current Work & Incoming Role">
          <p>Incoming <b className="text-foreground">SDE Intern at InMobi</b>, Bangalore (Summer 2027).</p>
          <p>Research Intern alumnus at Info Me.</p>
          <p>Institute Internship Coordinator at IIT Bombay Placement Cell.</p>
        </Block>
        <Block n="03" title="Studying & Building">
          <p>Deep reinforcement learning, multi-agent A2A orchestration, low-latency distributed queues, and explainable AI in high-frequency environments.</p>
        </Block>
        <section className="border-t border-border py-16">
          <p className="hud text-sm text-primary">04 // TECH STACK MATRIX</p>
          <div className="mt-8 grid gap-4 md:grid-cols-4">
            {STACK.map((g, gi) => (
              <motion.div
                key={g.group}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: gi * 0.1 }}
                className="rounded-[28px] border border-border bg-card p-6"
              >
                <h3 className="display-title text-3xl text-primary">{g.group}</h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {g.items.map((it) => (
                    <li key={it} className="hud cursor-default rounded-full border border-border px-3 py-1.5 text-xs transition-all hover:-translate-y-1 hover:border-primary hover:bg-primary hover:text-primary-foreground">
                      {it}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
      <Footer />
    </main>
  );
}
