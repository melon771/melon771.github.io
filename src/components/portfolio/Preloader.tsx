import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

function Core() {
  return (
    <svg viewBox="0 0 120 120" className="h-28 w-28 text-primary-foreground">
      <g className="animate-spin-slow" style={{ transformOrigin: "60px 60px" }}>
        <polygon points="60,6 107,33 107,87 60,114 13,87 13,33" fill="none" stroke="currentColor" strokeWidth="5" />
      </g>
      <g style={{ transformOrigin: "60px 60px", animation: "spin-slow 7s linear infinite reverse" }}>
        <polygon points="60,24 91,42 91,78 60,96 29,78 29,42" fill="none" stroke="currentColor" strokeWidth="3" />
      </g>
      <text x="60" y="68" textAnchor="middle" fontFamily="JetBrains Mono" fontWeight="700" fontSize="20" fill="currentColor">
        &lt;/&gt;
      </text>
    </svg>
  );
}

function Brackets({ side }: { side: "l" | "r" }) {
  return (
    <div className={`flex gap-2 ${side === "l" ? "flex-row-reverse" : ""}`}>
      {[0, 1, 2, 3].map((i) => (
        <svg
          key={i}
          viewBox="0 0 20 40"
          className="h-14 w-7 fill-primary-foreground"
          style={{
            ["--dx" as string]: side === "l" ? "-24px" : "24px",
            animation: `ripple 1.4s ${i * 0.15}s ease-out infinite`,
          }}
        >
          <polygon points={side === "l" ? "20,0 0,20 20,40" : "0,0 20,20 0,40"} />
        </svg>
      ))}
    </div>
  );
}

const COLS = 10;
const ROWS = 7;

export function Preloader({ onDone }: { onDone: () => void }) {
  const [pct, setPct] = useState(0);
  const [wipe, setWipe] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const t = setInterval(() => {
      setPct((p) => {
        const n = Math.min(100, p + Math.ceil(Math.random() * 7));
        if (n === 100) clearInterval(t);
        return n;
      });
    }, 45);
    // Safety net: never hold the visitor on the loader longer than 3s.
    const force = setTimeout(() => setPct(100), 3000);
    return () => {
      clearInterval(t);
      clearTimeout(force);
    };
  }, []);

  useEffect(() => {
    if (pct === 100) {
      const a = setTimeout(() => {
        setWipe(true);
        onDone();
      }, 350);
      const b = setTimeout(() => setGone(true), 2000);
      return () => {
        clearTimeout(a);
        clearTimeout(b);
      };
    }
    return undefined;
  }, [pct, onDone]);

  if (gone) return null;
  return (
    <div className="preloader-failsafe pointer-events-none fixed inset-0 z-[100]">
      {/* Diagonal staircase: grid of blocks peel away from the top-left corner */}
      {Array.from({ length: ROWS * COLS }).map((_, n) => {
        const r = Math.floor(n / COLS);
        const c = n % COLS;
        return (
          <motion.div
            key={n}
            className="absolute bg-primary"
            style={{
              left: `${(c * 100) / COLS}%`,
              top: `${(r * 100) / ROWS}%`,
              width: `${100 / COLS + 0.2}%`,
              height: `${100 / ROWS + 0.2}%`,
              transformOrigin: "top left",
            }}
            initial={{ scale: 1 }}
            animate={wipe ? { scale: 0 } : { scale: 1 }}
            transition={{ duration: 0.45, delay: (c + r) * 0.07, ease: [0.65, 0, 0.35, 1] }}
          />
        );
      })}
      <AnimatePresence>
        {!wipe && (
          <motion.div
            exit={{ opacity: 0, scale: 0.9 }}
            className="absolute inset-0 flex flex-col items-center justify-center gap-8"
          >
            <div className="flex items-center gap-6">
              <Brackets side="l" />
              <Core />
              <Brackets side="r" />
            </div>
            <p className="hud text-sm font-semibold text-primary-foreground">
              BOOT_SEQ // {String(pct).padStart(2, "0")}%
            </p>
            <div className="h-1 w-56 bg-primary-foreground/20">
              <div className="h-full bg-primary-foreground" style={{ width: `${pct}%` }} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
