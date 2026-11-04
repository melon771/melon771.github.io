import { animate, motion, useMotionValue, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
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
        className="pointer-events-none absolute inset-x-0 top-full mt-[0.02em] h-[0.7em] opacity-[0.78]"
        style={{ transform: "scaleX(0.68)" }}
      >
        {Array.from({ length: SLICES }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute inset-x-0 top-0 block whitespace-nowrap text-foreground"
            style={{ clipPath: `inset(${66 + i * 8}% 0 ${26 - i * 8}% 0)` }}
            initial={{ y: `${0.16 + i * 0.08}em`, opacity: 0 }}
            animate={ready ? { y: [`${0.16 + i * 0.08}em`, `${i * 0.08}em`, `${i * 0.08}em`, `${-0.1}em`], opacity: [0, 1, 1, 0] } : {}}
            transition={{ duration: 4.6, delay: 0.5 + i * 0.12, times: [0, 0.26, 0.72, 1], ease: "easeInOut" }}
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
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const rulerX = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const dotX = useTransform(scrollYProgress, [0, 1], ["63%", "20%"]);
  // The core lands on top of the title, then eases down out of the letters
  // once the page is fully revealed.
  const land = useMotionValue(0);
  useEffect(() => {
    if (!ready) return;
    const controls = animate(land, 1, { duration: 1.9, delay: 1.8, ease: [0.22, 1, 0.36, 1] });
    return () => controls.stop();
  }, [ready, land]);

  const coreY = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const coreScale = useTransform(scrollYProgress, [0, 1], [1, 0.7]);
  const coreLift = useTransform([coreY, land], (v: number[]) => (v[0] ?? 0) + (1 - (v[1] ?? 1)) * -300);
  const coreGrow = useTransform([coreScale, land], (v: number[]) => (v[0] ?? 1) * (1 + (1 - (v[1] ?? 1)) * 0.1));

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

        {/* center content */}
        <div className="relative z-10 flex flex-col items-center px-6 pt-12 text-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="max-w-xl text-xs uppercase leading-relaxed text-muted-foreground md:text-sm"
          >
            I engineer low-latency backends and multi-agent AI systems that are as scalable as they are impactful.
          </motion.p>
          <div className="relative mt-3 px-6 py-4 md:px-10">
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
            <h1 className="hero-title mt-2 text-[15vw] text-primary md:text-[11vw]">
              <Echo text="Software Developer" ready={ready} />
            </h1>
          </div>
        </div>

        <motion.div
          style={{ y: coreLift, scale: coreGrow }}
          className="absolute -bottom-[7%] left-1/2 z-20 h-[46%] w-[min(1150px,100%)] -translate-x-1/2"
        >
          <TensorCore />
        </motion.div>
      </motion.div>
    </section>
  );
}
