import { Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { CircuitCard } from "./Art";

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
        <motion.h2
          initial={{ y: 80, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="display-title mt-10 text-center text-[24vw] text-primary md:text-[16vw]"
        >
          About
        </motion.h2>
        <div className="mx-auto mt-10 grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <div className="relative mx-auto aspect-square w-full max-w-sm">
            {[100, 80, 60].map((s, i) => (
              <div
                key={s}
                className={`absolute rounded-full border ${i % 2 ? "border-foreground/40" : "border-primary"} ${i === 0 ? "animate-spin-slow border-dashed" : ""}`}
                style={{ inset: `${(100 - s) / 2}%` }}
              />
            ))}
            <svg viewBox="0 0 100 100" className="animate-glitch absolute inset-[25%]">
              <polygon points="50,8 72,22 72,46 50,58 28,46 28,22" className="fill-primary" />
              <polygon points="50,58 88,72 92,100 8,100 12,72" className="fill-foreground" />
              <rect x="34" y="28" width="32" height="6" className="fill-background" />
              <text x="50" y="88" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fontWeight="700" className="fill-background">{"{ }"}</text>
            </svg>
          </div>
          <div>
            <p className="display-title text-4xl leading-tight md:text-5xl">
              I'm Yash Shende, a software & AI engineer combining <span className="text-primary">algorithmic precision</span> with scalable system architecture.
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
