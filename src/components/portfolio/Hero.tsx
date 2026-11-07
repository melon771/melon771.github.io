import { animate, motion, useMotionValue, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { TensorCore } from "./TensorCore";

const TICKS = Array.from({ length: 12 }, (_, i) => i - 7);

function SystemStatusBadge() {
  const [coordinates, setCoordinates] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const updateCoordinates = (event: MouseEvent) => {
      setCoordinates({ x: event.clientX, y: event.clientY });
    };
    window.addEventListener("mousemove", updateCoordinates);
    return () => window.removeEventListener("mousemove", updateCoordinates);
  }, []);

  return (
    <div className="hud flex min-w-[190px] flex-col gap-1.5 rounded-sm border border-primary/20 bg-background/55 px-3 py-2 text-[9px] text-muted-foreground shadow-sm backdrop-blur-sm">
      <div className="flex items-center gap-2 text-foreground">
        <span className="size-1.5 animate-pulse rounded-full bg-lime" />
        <span>SYS_STATUS // SECURE</span>
      </div>
      <span className="tabular-nums">COORD // X:{String(coordinates.x).padStart(4, "0")} Y:{String(coordinates.y).padStart(4, "0")}</span>
    </div>
  );
}

function NetworkStatusBadge() {
  return (
    <div className="hud flex min-w-[190px] flex-col gap-1.5 rounded-sm border border-primary/20 bg-background/55 px-3 py-2 text-[9px] text-muted-foreground shadow-sm backdrop-blur-sm">
      <span>THROUGHPUT // <span className="text-primary">50K+ EVT/S</span></span>
      <span>LATENCY // <span className="text-primary">0.4MS</span></span>
    </div>
  );
}

// Main title with a white sliced echo stacked just beneath it, rising in strip by strip.
function Echo({ text, ready }: { text: string; ready: boolean }) {
  const ease = [0.16, 1, 0.3, 1] as const;
  void ready;
  return (
    <span className="relative inline-block">
      <motion.span
        className="relative block"
        initial={{ opacity: 1 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.1, ease }}
      >
        {text}
      </motion.span>
    </span>
  );
}

export function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const rulerX = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  // After the frame zooms to full size, the core rises from below and settles
  // overlapping the bottom of the title (matches the reference recording).
  const land = useMotionValue(0);
  useEffect(() => {
    if (!ready) return;
    const controls = animate(land, 1, { duration: 1.4, delay: 1.2, ease: [0.22, 1, 0.36, 1] });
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
        transition={{ duration: 1.3, delay: 0, ease: [0.65, 0, 0.35, 1] }}
        className="dot-grid relative h-[calc(100vh-6rem)] min-h-[640px] overflow-hidden rounded-[36px] border-[1.5px] border-primary bg-hero-obsidian">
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

        </div>

        <div aria-hidden="true" className="hero-floor pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[40%]" />

        {/* center content */}
        <div className="relative z-10 flex flex-col items-center px-6 pt-12 text-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 1.2 }}
            className="max-w-xl text-xs uppercase leading-relaxed text-muted-foreground md:text-sm"
          >
            I engineer low-latency backends and multi-agent AI systems that are as scalable as they are impactful.
          </motion.p>
          <div className="relative mx-auto mt-3 w-fit px-8 py-5 md:px-12">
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
            <h1 className="hero-title mt-2 whitespace-nowrap text-[18vw] text-primary lg:text-[9.5vw]">
              <span className="block lg:inline">Software</span>{" "}
              <span className="block lg:inline">Developer</span>
            </h1>
          </div>
        </div>

        <motion.div
          style={{ y: coreLift, scale: coreGrow }}
          className="absolute bottom-0 left-1/2 z-20 h-[50vh] min-h-[300px] max-h-[450px] w-[min(1150px,100%)] -translate-x-1/2"
        >
          <TensorCore />
        </motion.div>

        <div className="pointer-events-none absolute inset-x-5 bottom-5 z-30 hidden items-end justify-between gap-4 lg:flex">
          <SystemStatusBadge />
          <NetworkStatusBadge />
        </div>
      </motion.div>
    </section>
  );
}
