import { useState } from "react";
import { motion } from "framer-motion";
import { EMAIL, LINKS } from "./data";

export function Footer() {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <footer id="contact" className="relative bg-background">
      <div className="checker h-4" />
      <div className="flex min-h-[80vh] flex-col items-center justify-center px-6 py-20 text-center">
        <p className="display-title text-xl tracking-widest md:text-2xl">Ready to build?</p>
        <div className="relative mt-4">
          <div className="display-title relative text-[22vw] leading-none text-primary md:text-[16vw]">
            <span className="block" style={{ clipPath: "inset(0 0 50% 0)" }}>Contact me</span>
            {Array.from({ length: 6 }).map((_, i) => (
              <motion.span
                key={i}
                aria-hidden
                className="absolute inset-0 block"
                style={{ clipPath: `inset(${50 + i * 8.33}% 0 ${50 - (i + 1) * 8.33}% 0)` }}
                initial={{ x: (i % 2 ? 1 : -1) * 120, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.6 }}
              >
                Contact me
              </motion.span>
            ))}
          </div>
          <button
            onClick={copy}
            className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border-2 border-foreground bg-background py-1.5 pl-6 pr-1.5 text-xl font-semibold transition-transform hover:scale-105 md:text-3xl"
          >
            {copied ? "COPIED ✓" : "CONTACT"}
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground md:h-14 md:w-14">→</span>
          </button>
        </div>
        <nav className="hud mt-8 flex flex-wrap justify-center gap-4 text-xs">
          {[["HOME", "/"], ["ABOUT", "/about"], ["PROJECTS", "/#projects"], ["CONTACT", "/#contact"]].map(([l, h], i) => (
            <a key={l} href={h} className="flex items-center gap-4 hover:text-primary">
              {i > 0 && <span className="text-primary">✦</span>}
              {l}
            </a>
          ))}
        </nav>
      </div>
      <div className="grid border-y border-border md:grid-cols-[1fr_1.4fr]">
        <p className="hud p-6 text-xs text-muted-foreground md:p-8">
          Got a hard systems or AI problem? Let's connect and engineer something extraordinary together.
        </p>
        <button onClick={copy} className="flex items-center gap-3 border-t border-border p-6 text-left text-2xl font-semibold hover:text-primary md:border-l md:border-t-0 md:p-8 md:text-4xl">
          <span className="text-primary">✦</span> {EMAIL}
        </button>
      </div>
      <div className="flex flex-col items-center justify-between gap-4 px-6 py-6 md:flex-row">
        <span className="display-title text-lg">Yash <span className="text-primary">Shende</span></span>
        <nav className="flex flex-wrap gap-2">
          {LINKS.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="hud rounded-full border border-border px-4 py-1.5 text-[11px] transition-colors hover:border-primary hover:text-primary">
              {l.label}
            </a>
          ))}
        </nav>
        <span className="hud text-[10px] text-muted-foreground">Crafted by <span className="text-primary">YASH SHENDE</span></span>
      </div>
    </footer>
  );
}
