import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight } from "lucide-react";
import { EMAIL, LINKS, RESUME } from "./data";

export function Footer({ compact = false }: { compact?: boolean }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  // Button leans toward the cursor wherever it is on screen.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spring = { stiffness: 120, damping: 12, mass: 0.6 };
  const bx = useSpring(useTransform(mx, (v) => v * 40), spring);
  const by = useSpring(useTransform(my, (v) => v * 24), spring);
  const br = useSpring(useTransform(mx, (v) => v * 6), spring);
  useEffect(() => {
    const move = (e: MouseEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [mx, my]);

  return (
    <footer id={compact ? undefined : "contact"} className={`relative bg-background ${compact ? "border-t border-border" : ""}`}>
      {!compact && <div className="checker h-4" />}
      {!compact && (
      <div className="flex min-h-[80vh] flex-col items-center justify-center px-6 py-20 text-center">
        <p className="display-title text-xl tracking-widest md:text-2xl">Have something for me?</p>
        <div className="relative mt-10">
          <div className="display-title pointer-events-none relative flex h-[26vw] items-center justify-center whitespace-nowrap text-[19vw] leading-none text-primary">
            <span className="display-tall inline-block">Contact me</span>
          </div>
          <motion.a
            href={`mailto:${EMAIL}?subject=${encodeURIComponent("Hello Yash")}`}
            style={{ x: bx, y: by, rotate: br }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="display-title absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border-2 border-foreground bg-background py-1.5 pl-6 pr-1.5 text-xl md:text-3xl"
          >
            EMAIL ME
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground md:h-14 md:w-14"><ArrowRight className="h-5 w-5 md:h-7 md:w-7" strokeWidth={2.5} /></span>
          </motion.a>
        </div>
        <nav className="hud relative z-10 mt-8 flex flex-wrap justify-center gap-4 text-xs">
          <Link to="/" hash="" className="flex items-center gap-4 hover:text-primary">
            HOME
          </Link>
          <Link to="/about" className="flex items-center gap-4 hover:text-primary">
            <span className="text-primary">✦</span> ABOUT
          </Link>
          <Link to="/" hash="projects" className="flex items-center gap-4 hover:text-primary">
            <span className="text-primary">✦</span> PROJECTS
          </Link>
          <Link to="/" hash="contact" className="flex items-center gap-4 hover:text-primary">
            <span className="text-primary">✦</span> CONTACT
          </Link>
        </nav>
      </div>
      )}
      {!compact && (
      <div className="grid border-y border-border md:grid-cols-[1fr_1.4fr]">
        <p className="hud p-6 text-xs text-muted-foreground md:p-8">
          Got a hard systems or AI problem? Let's connect and engineer something extraordinary together.
        </p>
        <div className="flex flex-col gap-3 border-t border-border p-6 md:border-l md:border-t-0 md:p-8">
          <a href={`mailto:${EMAIL}`} className="display-title flex items-center gap-3 break-all text-2xl hover:text-primary md:text-4xl">
            <span className="text-primary">✦</span> {EMAIL}
          </a>
          <button onClick={copy} className="hud w-fit rounded-full border border-border px-3 py-1 text-[10px] text-muted-foreground transition-colors hover:border-primary hover:text-primary">
            {copied ? "COPIED ✓" : "COPY EMAIL"}
          </button>
        </div>
      </div>
      )}
      <div className="flex flex-col items-center justify-between gap-4 px-6 py-6 md:flex-row">
        <span className="display-title text-lg">Yash <span className="text-primary">Shende</span></span>
        <nav className="flex flex-wrap gap-2">
          {LINKS.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="hud rounded-full border border-border px-4 py-1.5 text-[11px] transition-colors hover:border-primary hover:text-primary">
              {l.label}
            </a>
          ))}
          <a href={RESUME} target="_blank" rel="noreferrer" className="hud inline-flex items-center gap-1 rounded-full bg-primary px-4 py-1.5 text-[11px] text-primary-foreground transition-transform hover:scale-105">
            RESUME <ArrowDown className="h-3 w-3" strokeWidth={2.5} />
          </a>
        </nav>
        <span className="hud text-[10px] text-muted-foreground">Crafted by <span className="text-primary">YASH SHENDE</span></span>
      </div>
    </footer>
  );
}
