import { useState } from "react";
import { motion } from "framer-motion";
import { EMAIL, LINKS } from "./data";

export function Footer() {
  const [copied, setCopied] = useState(false);
  return (
    <footer id="contact" className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-primary px-6 py-16 text-primary-foreground md:px-16">
      <p className="hud text-sm">// READY TO BUILD?</p>
      <div>
        <h2 className="display-title text-[16vw] md:text-[12vw]">Ready to build?</h2>
        <div className="relative display-title text-[24vw] leading-none md:text-[20vw]">
          <span className="block" style={{ clipPath: "inset(0 0 50% 0)" }}>Contact</span>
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
              Contact
            </motion.span>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <button
          onClick={() => {
            navigator.clipboard.writeText(EMAIL);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
          }}
          className="group text-left"
        >
          <span className="hud text-xs">{copied ? "COPIED ✓" : "CLICK TO COPY"}</span>
          <span className="block text-2xl font-bold underline decoration-2 underline-offset-4 md:text-4xl">{EMAIL}</span>
        </button>
        <nav className="flex flex-wrap gap-3">
          {LINKS.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="hud rounded-full border-2 border-primary-foreground px-5 py-2 text-sm font-semibold transition-colors hover:bg-primary-foreground hover:text-primary">
              {l.label} ↗
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
