import { motion } from "framer-motion";
import { PROJECTS } from "./data";

function Mockup({ i }: { i: number }) {
  return (
    <div className="w-full rotate-[-4deg] rounded-2xl border border-border bg-background p-4 shadow-2xl transition-transform duration-500 group-hover:rotate-0 group-hover:scale-105">
      <div className="mb-3 flex gap-1.5">
        {[0, 1, 2].map((d) => <span key={d} className="h-2.5 w-2.5 rounded-full bg-muted" />)}
      </div>
      <div className="grid grid-cols-3 gap-2">
        {["EVENTS", "LATENCY", "SCORE"].map((k, j) => (
          <div key={k} className="rounded-lg bg-muted p-2">
            <p className="hud text-[8px] text-muted-foreground">{k}</p>
            <p className="display-title text-xl text-primary">{[50 + i * 7, 0.4 + i / 10, 95 - i][j]}</p>
          </div>
        ))}
      </div>
      <div className="mt-3 flex h-24 items-end gap-1">
        {Array.from({ length: 24 }).map((_, k) => (
          <span key={k} className={`flex-1 rounded-sm ${k % 5 === i % 5 ? "bg-accent" : "bg-primary/70"}`} style={{ height: `${25 + ((k * 37 + i * 13) % 70)}%` }} />
        ))}
      </div>
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="bg-background px-3 pb-24 pt-28 md:px-8">
      <h2 className="display-title px-4 text-[14vw] md:text-[10vw]">
        Projects <span className="text-primary">&</span> Experience
      </h2>
      <div className="mt-12">
        {PROJECTS.map((p, i) => (
          <div key={p.title} className="sticky" style={{ top: `${80 + i * 14}px` }}>
            <motion.article
              initial={{ y: 80, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              className={`group mb-10 grid min-h-[78vh] items-center gap-8 rounded-[36px] border-[1.5px] p-8 md:grid-cols-[1fr_1.1fr_1fr] md:p-12 ${
                i % 2 ? "border-primary bg-card" : "border-border bg-muted"
              }`}
            >
              <div>
                <p className="display-title text-[7rem] leading-none text-primary md:text-[10rem]">({String(i + 1).padStart(2, "0")})</p>
                <p className="hud mt-4 text-xs text-muted-foreground">{p.date}</p>
              </div>
              <Mockup i={i} />
              <div>
                <h3 className="display-title text-4xl md:text-5xl">{p.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{p.summary}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="hud rounded-full border border-border px-3 py-1 text-[10px]">{t}</span>
                  ))}
                </div>
                <a href={p.href} target="_blank" rel="noreferrer" className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground">
                  VIEW ↗
                </a>
              </div>
            </motion.article>
          </div>
        ))}
      </div>
    </section>
  );
}
