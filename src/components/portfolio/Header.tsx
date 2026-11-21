import { Link, useNavigate } from "@tanstack/react-router";
import { useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { useWipe } from "@/components/StripWipe";
import { RESUME } from "./data";

export function Header() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const { runWipe } = useWipe();
  // Menu picks close the screen with the strips, then open the new page in reverse order.
  const go = (run: () => void) => (e: MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    void runWipe(run);
  };
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-4 md:px-10">
      <div className="flex items-center gap-4">
        <button onClick={() => setOpen((o) => !o)} className="group flex items-center gap-2 text-sm font-medium">
          Menu
          <span className={`text-2xl text-primary transition-transform duration-500 ${open ? "rotate-45" : "group-hover:rotate-90"}`}>+</span>
        </button>
        <span className="hud hidden items-baseline gap-4 text-[10px] tracking-[0.12em] text-foreground/75 md:flex">
          <span>
            INCOMING SDE INTERN @{" "}
            <span className="text-foreground underline decoration-primary decoration-2 underline-offset-[5px]">INMOBI</span>
          </span>
          <span className="text-primary">SUMMER 2027</span>
        </span>
      </div>
      <Link to="/" hash="" aria-label="Home" className="absolute left-1/2 -translate-x-1/2">
        <svg viewBox="0 0 40 40" className="h-9 w-9 animate-spin-slow text-primary">
          <polygon points="20,2 38,20 20,38 2,20" fill="none" stroke="currentColor" strokeWidth="2" />
          <line x1="20" y1="2" x2="20" y2="38" stroke="currentColor" strokeWidth="1.5" />
          <polygon points="20,2 28,20 20,38 12,20" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </Link>
      <div className="flex items-center gap-2">
        <a
          href={RESUME}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1 rounded-full bg-primary py-1 pl-4 pr-1 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105"
        >
          RESUME
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-background text-primary"><ArrowDown className="h-4 w-4" strokeWidth={2.5} /></span>
        </a>
        <Link
          to="/"
          hash="contact"
          onClick={() => setOpen(false)}
          className="hidden items-center gap-1 rounded-full border border-border bg-background/70 py-1 pl-4 pr-1 text-sm font-semibold backdrop-blur sm:flex"
        >
          CONTACT
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground"><ArrowRight className="h-4 w-4" strokeWidth={2.5} /></span>
        </Link>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute left-5 top-16 flex flex-col gap-1 rounded-3xl border border-primary bg-background p-5 md:left-10"
          >
            <Link to="/about" onClick={go(() => navigate({ to: "/about" }))} className="display-title text-4xl transition-colors hover:text-primary">
              About
            </Link>
            <Link to="/" hash="expertise" onClick={go(() => navigate({ to: "/", hash: "expertise" }))} className="display-title text-4xl transition-colors hover:text-primary">
              Expertise
            </Link>
            <Link to="/" hash="projects" onClick={go(() => navigate({ to: "/", hash: "projects" }))} className="display-title text-4xl transition-colors hover:text-primary">
              Projects
            </Link>
            <Link to="/" hash="contact" onClick={go(() => navigate({ to: "/", hash: "contact" }))} className="display-title text-4xl transition-colors hover:text-primary">
              Contact
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
