import { motion } from "framer-motion";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

// Nine vertical strips, the same ones the boot screen uses. They rise from the
// bottom to close the screen (left to right), then slide out the top to open the
// new page in the opposite order (right to left).
const COLS = 9;
const IN_DUR = 0.8;
const IN_STAGGER = 0.1;
const OUT_DUR = 1.3;
const OUT_STAGGER = 0.17;
const EASE = [0.65, 0, 0.35, 1] as const;

const COVER_MS = (IN_DUR + (COLS - 1) * IN_STAGGER) * 1000;
const OPEN_MS = (OUT_DUR + (COLS - 1) * OUT_STAGGER) * 1000;

type Phase = "idle" | "closing" | "opening";

type WipeApi = {
  phase: Phase;
  runWipe: (run: () => void | Promise<void>) => Promise<void>;
};

const WipeCtx = createContext<WipeApi>({ phase: "idle", runWipe: async () => {} });

export function useWipe() {
  return useContext(WipeCtx);
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function WipeProvider({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<Phase>("idle");
  const busy = useRef(false);

  const runWipe = useCallback(async (run: () => void | Promise<void>) => {
    if (busy.current) return;
    busy.current = true;
    setPhase("closing");
    await sleep(COVER_MS);
    try {
      await run();
    } catch {
      // Navigation failed — still reveal the screen rather than leave it covered.
    }
    await sleep(140);
    setPhase("opening");
    await sleep(OPEN_MS);
    setPhase("idle");
    busy.current = false;
  }, []);

  const value = useMemo(() => ({ phase, runWipe }), [phase, runWipe]);

  return (
    <WipeCtx.Provider value={value}>
      {children}
      {phase !== "idle" && (
        <div className="fixed inset-0 z-[100]">
          {Array.from({ length: COLS }).map((_, c) => (
            <motion.div
              key={c}
              className="absolute top-0 h-full border-r-[3px] border-background/25 bg-primary shadow-[inset_-18px_0_28px_-16px_var(--color-background)]"
              style={{ left: `${(c * 100) / COLS}%`, width: `${100 / COLS + 0.3}%` }}
              initial={{ y: "108%" }}
              animate={{ y: phase === "closing" ? "0%" : "-108%" }}
              transition={
                phase === "closing"
                  ? { duration: IN_DUR, delay: c * IN_STAGGER, ease: EASE }
                  : { duration: OUT_DUR, delay: (COLS - 1 - c) * OUT_STAGGER, ease: EASE }
              }
            />
          ))}
        </div>
      )}
    </WipeCtx.Provider>
  );
}
