import { motion, useScroll, useTransform, useVelocity, useSpring } from "framer-motion";
import { useRef } from "react";
import { TensorCore } from "./TensorCore";

const TICKS = Array.from({ length: 12 }, (_, i) => i - 7);

// Main title with a white sliced echo stacked just beneath it, rising in strip by strip.
function Echo({ text, ready }: { text: string; ready: boolean }) {
  const ease = [0.16, 1, 0.3, 1] as const;
  const SLICES = 3;
  return (
    <span className="relative inline-block">
      <motion.span
        className="relative block"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={ready ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1.8, delay: 0.3, ease }}
      >
        {text}
      </motion.span>
      {/* Narrowed and kept tight under the title so it never reaches the side
          telemetry, the reticle, or the node sphere behind it. */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-full mt-[0.01em] h-[0.3em] opacity-[0.78]"
        style={{ transform: "scaleX(0.68)" }}
      >
        {Array.from({ length: SLICES }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute inset-x-0 top-0 block whitespace-nowrap text-foreground"
            style={{ clipPath: `inset(${44 + i * 5}% 0 ${50 - i * 5}% 0)` }}
            initial={{ y: `${0.05 + i * 0.035}em`, opacity: 0 }}
            animate={ready ? { y: `${i * 0.035}em`, opacity: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.5 + i * 0.12, ease }}
          >
            {text}
          </motion.span>
        ))}
      </span>
    </span>
  );
}

export function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const rulerX = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const dotX = useTransform(scrollYProgress, [0, 1], ["63%", "20%"]);
  const vel = useVelocity(scrollY);
  const spin = useSpring(useTransform(scrollY, (v) => v * 0.4), { stiffness: 80, damping: 20 });
  const reticleScale = useSpring(useTransform(vel, [-3000, 0, 3000], [1.25, 1, 1.25]), { stiffness: 100, damping: 20 });
  const coreY = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const coreScale = useTransform(scrollYProgress, [0, 1], [1, 0.7]);

  return (
    <section ref={ref} className="relative min-h-[110vh] px-3 pb-0 pt-20 md:px-8">
      <motion.div
        initial={{ scale: 1.18, opacity: 0.6 }}
        animate={ready ? { scale: 1, opacity: 1 } : {}}
        transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
        className="dot-grid relative h-[calc(100vh-6rem)] min-h-[640px] overflow-hidden rounded-[36px] border-[1.5px] border-primary">
        {/* ruler */}
        <div className="absolute inset-x-0 top-0 h-12 overflow-hidden">
          <motion.div style={{ x: rulerX }} className="flex w-[140%] justify-between px-10">
            {TICKS.concat([5, 6, 7]).map((n) => (
              <div key={n} className="flex flex-col items-center">
                <div className="flex gap-[5px]">
                  {Array.from({ length: 9 }).map((_, i) => (
                    <span key={i} className={`w-px bg-primary/60 ${i === 0 ? "h-4 bg-primary" : "h-2"}`} />
                  ))}
                </div>
                <span className="hud mt-1 self-start text-[9px] text-muted-foreground">
                  {n < 0 ? `-0${-n}` : n === 0 ? "00" : `+0${n}`}
                </span>
              </div>
            ))}
          </motion.div>
          <motion.span style={{ left: dotX }} className="absolute top-1 h-3 w-3 rounded-full bg-primary" />
        </div>

        {/* left telemetry */}
        <div className="absolute left-5 top-1/2 hidden -translate-y-1/2 flex-col gap-4 md:flex">
          <div className="flex h-24 items-end gap-1">
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i} className="animate-eq h-full w-1.5 bg-primary" style={{ animationDelay: `${i * 0.13}s` }} />
            ))}
          </div>
          <div className="hud space-y-2 text-[10px] text-muted-foreground [writing-mode:vertical-rl]">
            <p>SYS_LATENCY: <span className="text-primary">0.4ms</span></p>
            <p>EVENTS: <span className="text-primary">50K+/s</span></p>
            <p>LOC: IIT_BOMBAY</p>
          </div>
        </div>

        {/* right reticle */}
        <motion.div
          style={{ rotate: spin, scale: reticleScale }}
          className="absolute right-6 top-1/2 hidden h-24 w-24 -translate-y-1/2 md:block"
        >
          <svg viewBox="0 0 100 100" className="h-full w-full text-primary">
            <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
            <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <line x1="50" y1="0" x2="50" y2="100" stroke="currentColor" strokeWidth="1" />
            <line x1="0" y1="50" x2="100" y2="50" stroke="currentColor" strokeWidth="1" />
            <circle cx="50" cy="20" r="4" fill="currentColor" />
          </svg>
          <p className="hud mt-2 text-center text-[9px] text-muted-foreground">SCROLL_GYRO</p>
        </motion.div>

        <div className="relative z-10 flex flex-col items-center px-6 pt-8 text-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="max-w-xl text-xs uppercase leading-relaxed text-muted-foreground md:text-sm"
          >
            I engineer low-latency backends and multi-agent AI systems that are as scalable as they are impactful.
          </motion.p>
          <div className="relative mt-5 px-6 py-4 md:px-10">
            {["left-0 top-0 border-l-2 border-t-2", "right-0 top-0 border-r-2 border-t-2", "bottom-0 left-0 border-b-2 border-l-2", "bottom-0 right-0 border-b-2 border-r-2"].map((c) => (
              <span key={c} className={`absolute h-8 w-8 rounded-sm border-foreground ${c}`} />
            ))}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.35 }}
              className="display-title text-2xl tracking-widest md:text-4xl"
            >
              Yash Shende
            </motion.p>
            <h1 className="display-title mt-2 flex h-[18.5vw] items-center justify-center whitespace-nowrap text-[13vw] text-primary">
              <span className="display-tall inline-block">
                <Echo text="Software Developer" ready={ready} />
              </span>
            </h1>
          </div>
        </div>

        <motion.div
          style={{ y: coreY, scale: coreScale }}
          className="absolute bottom-[1%] left-1/2 z-0 h-[36%] w-[min(900px,100%)] -translate-x-1/2"
        >
          <TensorCore />
        </motion.div>
      </motion.div>
    </section>
  );
}
