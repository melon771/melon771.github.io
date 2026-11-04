import { Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { CircuitCard } from "./Art";
import yMonogram from "@/assets/y-monogram.png.asset.json";

export function AboutTeaser() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [200, 0]);
  const y2 = useTransform(scrollYProgress, [0, 1], [120, 0]);

  return (
    <section ref={ref} className="relative -mt-24">
      <motion.div style={{ y: y1 }} className="mx-4 h-16 rounded-t-[36px] bg-secondary md:mx-12" />
      <motion.div style={{ y: y2 }} className="-mt-8 mx-2 h-16 rounded-t-[36px] bg-accent md:mx-6" />
      <div className="relative -mt-8 rounded-t-[36px] bg-background px-6 pb-28 pt-20 md:px-16">
        <div className="flex justify-center">
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.div
              key={i}
              initial={{ rotate: 0, x: 0, opacity: 0 }}
              whileInView={{ rotate: (i - 2) * 9, x: (i - 2) * 30, y: Math.abs(i - 2) * 10, opacity: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ delay: i * 0.08, type: "spring", stiffness: 120, damping: 14 }}
              className="-mx-6 h-36 w-24 overflow-hidden rounded-2xl border-2 border-primary bg-card shadow-2xl md:h-44 md:w-32"
            >
              <CircuitCard variant={i} />
            </motion.div>
          ))}
        </div>
        <div className="mx-auto mt-16 grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <div className="order-2 md:order-1">
            <p className="hud text-sm text-primary">WHO AM I //</p>
            <p className="display-title mt-6 text-4xl leading-tight md:text-5xl">
              I'm Yash Shende, a software & AI developer combining <span className="text-primary">algorithmic precision</span> with scalable system architecture.
            </p>
            <p className="mt-6 max-w-md text-muted-foreground">
              IIT Bombay junior building agentic AI systems and low-latency backends — incoming SDE intern at InMobi.
            </p>
            <Link
              to="/about"
              className="group mt-10 inline-flex items-center gap-3 rounded-full border border-foreground/30 px-7 py-4 text-sm font-bold transition-colors hover:border-primary"
            >
              ABOUT
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
          <div className="relative order-1 mx-auto aspect-square w-full max-w-sm md:order-2">
            {[100, 80, 60].map((s, i) => (
              <div
                key={s}
                className={`absolute rounded-full border ${i % 2 ? "border-foreground/40" : "border-primary"} ${i === 0 ? "animate-spin-slow border-dashed" : ""}`}
                style={{ inset: `${(100 - s) / 2}%` }}
              />
            ))}
            <div
              className="absolute inset-[6%] rounded-full border border-foreground/10"
              style={{
                background:
                  "radial-gradient(circle at 50% 42%, color-mix(in oklab, var(--foreground) 9%, var(--background)), var(--background) 72%)",
                boxShadow:
                  "0 30px 80px -30px rgba(0,0,0,0.8), inset 0 1px 0 color-mix(in oklab, var(--foreground) 12%, transparent)",
              }}
            />
            <div className="absolute inset-[11%] overflow-hidden rounded-full">
              <img
                src={yMonogram.url}
                alt="Yash Shende monogram"
                className="h-full w-full object-cover"
                style={{ transform: "scale(1.06)" }}
              />
            </div>
          </div>
          <div>
            <p className="display-title text-4xl leading-tight md:text-5xl">
              I'm Yash Shende, a software & AI developer combining <span className="text-primary">algorithmic precision</span> with scalable system architecture.
            </p>
            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-bold text-primary-foreground transition-transform hover:scale-105"
            >
              EXPLORE FULL STORY / ABOUT <span>→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
