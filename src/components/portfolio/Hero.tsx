import { animate, motion, useMotionValue, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { TensorCore } from "./TensorCore";

const TICKS = Array.from({ length: 12 }, (_, i) => i - 7);

// Main title with a stack of white full-width copies peeking out beneath it as
// thin horizontal bands (like the reference). They collapse up into the title
// once the frame has zoomed to full size, leaving only the yellow title.
const ECHO_COPIES = 5;
const ECHO_STEP = 0.085; // em between bands
const ECHO_BAND = 0.055; // em of each band left visible

function Echo({ text, ready }: { text: string; ready: boolean }) {
  return (
    <span className="relative inline-block">
      {Array.from({ length: ECHO_COPIES }).map((_, i) => {
        // Each band reveals a different slice of the letters (tops first, bottoms
        // last) so the stack reads like a scanned copy of the title.
        const lift = (ECHO_COPIES - 1 - i) * 0.13;
        const off = (i + 1) * ECHO_STEP + lift;
        return (
          <motion.span
            key={i}
            aria-hidden
            className="pointer-events-none absolute inset-0 block text-foreground"
            style={{ clipPath: `inset(calc(100% - ${ECHO_BAND + lift}em) -2% calc(${lift}em - 0.05em) -2%)`, zIndex: 0 }}
            initial={{ y: `${off}em`, opacity: 1 }}
            animate={ready ? { y: "0em", opacity: 0 } : {}}
            transition={{
              y: { duration: 1.5, delay: 3.5 + (ECHO_COPIES - 1 - i) * 0.09, ease: [0.65, 0, 0.35, 1] },
              opacity: { duration: 0.5, delay: 4.5 + (ECHO_COPIES - 1 - i) * 0.09, ease: "easeOut" },
            }}
          >
            {text}
          </motion.span>
        );
      })}
      <span className="relative z-10 block">{text}</span>
    </span>
  );
}

export function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const rulerX = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const dotX = useTransform(scrollYProgress, [0, 1], ["63%", "20%"]);
  // After the frame zooms to full size, the core rises from below and settles
  // overlapping the bottom of the title (matches the reference recording).
  const land = useMotionValue(0);
  useEffect(() => {
    if (!ready) return;
    const controls = animate(land, 1, { duration: 1.8, delay: 3.6, ease: [0.22, 1, 0.36, 1] });
    return () => controls.stop();
  }, [ready, land]);

  const coreY = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const coreScale = useTransform(scrollYProgress, [0, 1], [1, 0.7]);
  const coreLift = useTransform([coreY, land], (v: number[]) => (v[0] ?? 0) + (1 - (v[1] ?? 1)) * 420);
  const coreGrow = useTransform([coreScale, land], (v: number[]) => (v[0] ?? 1) * (1 - (1 - (v[1] ?? 1)) * 0.08));

  return (
    <section ref={ref} className="relative min-h-[110vh] px-3 pb-0 pt-20 md:px-8">
      <motion.div
        initial={{ scale: 0.58, borderColor: "transparent" }}
        animate={ready ? { scale: 1, borderColor: "var(--color-primary)" } : {}}
        transition={{ duration: 2.2, delay: 0.6, ease: [0.65, 0, 0.35, 1] }}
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
            transition={{ duration: 1, delay: 2.4 }}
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
          className="absolute -bottom-[6%] left-1/2 z-20 h-[64%] w-[min(1150px,100%)] -translate-x-1/2"
        >
          <TensorCore />
        </motion.div>
      </motion.div>
    </section>
  );
}
