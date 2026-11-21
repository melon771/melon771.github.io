import { motion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { DagArt, MeshArt, ServerArt } from "./Art";
import { ArrowRight } from "lucide-react";
import iitbLogo from "@/assets/iitb-logo.png";

function TreeArt() {
  const nodes: [number, number][] = [[50,14],[28,42],[72,42],[16,72],[40,72],[60,72],[84,72]];
  const edges: [number, number][] = [[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]];
  return (
    <svg viewBox="0 0 100 90" className="h-full w-full">
      {edges.map(([a,b],i)=><line key={i} x1={nodes[a]![0]} y1={nodes[a]![1]} x2={nodes[b]![0]} y2={nodes[b]![1]} stroke="var(--color-primary)" strokeWidth="1.5" />)}
      {nodes.map(([x,y],i)=><circle key={i} cx={x} cy={y} r="6" fill={i===0?"var(--color-primary)":"var(--color-background)"} stroke="var(--color-primary)" strokeWidth="1.5" />)}
    </svg>
  );
}

const CARDS = [
  { tag: "C++ & Problem Solving", title: "Data Structures & Algorithms", copy: "Graphs, dynamic programming, trees and greedy algorithms, sharpened through steady LeetCode practice.", Art: TreeArt, stat: { v: "350+", l: "LeetCode problems solved" } },
  { tag: "Low-Latency SDE", title: "Backend & Distributed Systems", copy: "Building real-time event pipelines and backend services with FastAPI, RabbitMQ and PostgreSQL.", Art: ServerArt },
  { tag: "Agentic AI & RAG", title: "Multi-Agent & LLM Systems", copy: "Building RAG pipelines with LangGraph and designing multi-agent systems with Google ADK.", Art: DagArt },
  { tag: "GANs & Ensembles", title: "Deep Learning & Vision", copy: "Training GANs, LSTM autoencoders and Transformers in PyTorch, with SHAP for explainability.", Art: MeshArt },
];

// Line-art mentorship emblem in the style of an institute seal: tick ring, curved
// title, a mentor pointing a mentee toward a star above an open book, and a ribbon.
// Stroked in currentColor so it reads like the IIT Bombay watermark beside it.
function MentorArt() {
  const ticks = Array.from({ length: 36 }, (_, i) => (i / 36) * Math.PI * 2);
  const mono = { fontFamily: "JetBrains Mono, monospace", fontWeight: 700 } as const;
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full text-white" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <path id="mentor-arc" d="M 24 100 A 76 76 0 0 1 176 100" />
      </defs>
      {/* outer seal */}
      <circle cx="100" cy="100" r="94" strokeWidth="3" />
      {ticks.map((a, i) => (
        <line key={i} x1={100 + Math.cos(a) * 88} y1={100 + Math.sin(a) * 88} x2={100 + Math.cos(a) * (i % 3 ? 85 : 81)} y2={100 + Math.sin(a) * (i % 3 ? 85 : 81)} strokeWidth="1.5" />
      ))}
      <circle cx="100" cy="100" r="64" strokeWidth="2" />
      <text fill="currentColor" stroke="none" fontSize="11" letterSpacing="2.4" style={mono}>
        <textPath href="#mentor-arc" startOffset="50%" textAnchor="middle">STUDENT MENTORSHIP</textPath>
      </text>
      {/* star the mentor points toward, with a dashed growth path from the mentee */}
      <path d="M134 50 l3.2 7.4 8 .7 -6 5.3 1.8 7.9 -7 -4.2 -7 4.2 1.8 -7.9 -6 -5.3 8 -.7z" strokeWidth="2" />
      <path d="M124 82 Q132 72 132 70" strokeWidth="1.5" strokeDasharray="2 4" />
      {/* mentor */}
      <circle cx="82" cy="72" r="11" strokeWidth="2.5" />
      <path d="M62 122 Q62 90 82 90 Q96 90 100 104" strokeWidth="2.5" />
      <path d="M96 98 L124 66" strokeWidth="2.5" />
      {/* mentee */}
      <circle cx="122" cy="94" r="8" strokeWidth="2.5" />
      <path d="M108 122 Q108 106 122 106 Q136 106 136 122" strokeWidth="2.5" />
      {/* open book */}
      <path d="M58 128 Q79 120 100 128 Q121 120 142 128 L142 142 Q121 134 100 142 Q79 134 58 142 Z" strokeWidth="2.5" />
      <path d="M100 128 L100 142" strokeWidth="2" />
      <path d="M66 131 Q80 126 93 131 M107 131 Q120 126 134 131" strokeWidth="1.2" />
      {/* ribbon */}
      <path d="M40 158 L56 152 L144 152 L160 158 L152 166 L160 174 L140 168 L60 168 L40 174 L48 166 Z" strokeWidth="2.5" />
      <text x="100" y="164" fill="currentColor" stroke="none" fontSize="8.5" letterSpacing="1.8" textAnchor="middle" style={mono}>LEARN · GUIDE · GROW</text>
    </svg>
  );
}

const OTHER: { n: string; t: string; m?: string; d: string; pts?: string[]; s?: { v: string; l: string }; badge?: "iitb" | "mentor" }[] = [
  {
    n: "01",
    t: "Executive Leadership & Outreach",
    m: "Institute Internship Coordinator · Placement Cell · Jun '26 – Present",
    d: "One of 24 selected from 250+ applicants to secure and streamline internships for IIT Bombay.",
    pts: [
      "Outreach to 250+ companies and 50+ global universities",
      "Talks, resume sessions, GDs and interviews for 2,900+ students",
      "Co-ran Freshmen Orientation for 1,600+ students",
    ],
    s: { v: "18%", l: "YoY internship growth" },
    badge: "iitb",
  },
  {
    n: "02",
    t: "Social Entrepreneurship",
    m: "Project Associate · Enactus IIT Bombay · Apr '25 – Apr '26",
    d: "Part of a 6-member core team running social ventures built for lasting community impact.",
    pts: [
      "Reworked NGO support into an experiential art-kit platform, shaped with 7+ NGOs",
      "Designed products and kits that keep traditional arts alive and support artisans' livelihoods",
      "Qualified for IDEAS Level 1 and secured a ₹50K grant",
    ],
    s: { v: "₹50K", l: "IDEAS Level 1 grant" },
  },
  {
    n: "03",
    t: "Student Mentorship",
    m: "Mentor · DAMP · Seasons of Code · Summer of Science",
    d: "Helping juniors at IIT Bombay find their footing in academics and hands-on AI.",
    pts: [
      "One of 47 DAMP members, guiding 6+ students through the SMP programme",
      "Led 40+ learners through DSA and Generative AI in Seasons of Code 2026",
      "Ran an 8-week Image Generation track for 8+ students in SOS 2026",
    ],
    s: { v: "50+", l: "Students mentored" },
    badge: "mentor",
  },
];

function SweepChar({ ch, i, n, progress, fadeIn, fadeOut, inDur = 0.04, outDur = 0.04 }: {
  ch: string; i: number; n: number; progress: MotionValue<number>;
  fadeIn: [number, number]; fadeOut: [number, number];
  inDur?: number | undefined; outDur?: number | undefined;
}) {
  const fi = fadeIn[0] + (fadeIn[1] - fadeIn[0]) * (i / n);
  const fo = fadeOut[0] + (fadeOut[1] - fadeOut[0]) * ((n - 1 - i) / n);
  const opacity = useTransform(progress, [fi, fi + inDur, fo, fo + outDur], [0, 1, 1, 0]);
  const y = useTransform(progress, [fi, fi + inDur], ["0.15em", "0em"]);
  return <motion.span style={{ opacity, y }} className="inline-block will-change-transform">{ch === " " ? " " : ch}</motion.span>;
}

function SweepWords({ text, progress, fadeIn, fadeOut, className, inDur, outDur }: {
  text: string; progress: MotionValue<number>;
  fadeIn: [number, number]; fadeOut: [number, number]; className?: string;
  inDur?: number | undefined; outDur?: number | undefined;
}) {
  const words = text.split(" ");
  const total = text.replace(/ /g, "").length || 1;
  let k = 0;
  return (
    <span className={className}>
      {words.map((w, wi) => (
        <span key={wi}>
          <span className="inline-block whitespace-nowrap">
            {w.split("").map((c, ci) => (
              <SweepChar key={ci} ch={c} i={k++} n={total} progress={progress} fadeIn={fadeIn} fadeOut={fadeOut} inDur={inDur} outDur={outDur} />
            ))}
          </span>
          {wi < words.length - 1 ? " " : null}
        </span>
      ))}
    </span>
  );
}

// Card motion, shared by FanCard and the subtitle's exit timing.
const CARD_START = 0.66;   // cards rise only once every subtitle letter is opaque
const CARD_STEP = 0.05;
const CARD_DUR = 0.26;
const CARD_TRAVEL = 110;   // vh the cards rise from
const CARD_HALF = 30;      // vh: half a card's height
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
// progress at which the first card's top edge reaches the centred subtitle line
const CROSS = CARD_START + CARD_DUR * (1 - Math.cbrt(CARD_HALF / CARD_TRAVEL));
// the words lift and dissolve just before that happens
const SUB_OUT: [number, number] = [CROSS - 0.1, CROSS - 0.05];

// The entry timeline above runs inside the first SEQ share of the section;
// the remaining scroll is a hold where cards float and the page fades to black.
const SEQ = 0.72;
const HOLD: [number, number] = [0.8, 1];

function FanCard({ i, progress, raw }: { i: number; progress: MotionValue<number>; raw: MotionValue<number> }) {
  const mid = (CARDS.length - 1) / 2;
  // Hold: a slow, gentle bob (half a sine wave, ramped in) instead of a fast juggle.
  const smoothstep = (t: number) => t * t * (3 - 2 * t);
  const float = useTransform(raw, (v) => {
    const t = Math.min(1, Math.max(0, (v - HOLD[0]) / (HOLD[1] - HOLD[0])));
    return Math.sin(t * Math.PI + i * 0.9) * 8 * smoothstep(Math.min(1, t * 3));
  });
  // Exit: cards drift up, shrink slightly and dissolve into the black, staggered,
  // finishing before the sticky unpins so the next section takes over cleanly.
  const exitStart = 0.82 + i * 0.015;
  const exitEnd = exitStart + 0.09;
  const exitY = useTransform(raw, [exitStart, exitEnd], [0, -90], { ease: smoothstep });
  const opacity = useTransform(raw, [exitStart, exitEnd], [1, 0], { ease: smoothstep });
  const exitScale = useTransform(raw, [exitStart, exitEnd], [1, 0.92], { ease: smoothstep });
  const innerY = useTransform([float, exitY], ([f, e]) => (f as number) + (e as number));

  const start = CARD_START + i * CARD_STEP;
  const y = useTransform(progress, [start, start + CARD_DUR], ["110vh", "0vh"], { ease: easeOut });
  const rotate = useTransform(progress, [start, start + CARD_DUR], [14, (i - mid) * 6], { ease: easeOut });
  const enterScale = useTransform(progress, [start, start + CARD_DUR], [0.9, 1], { ease: easeOut });
  const scale = useTransform([enterScale, exitScale], ([a, b]) => (a as number) * (b as number));
  const c = CARDS[i]!;
  return (
    <motion.article
      style={{ y, rotate, scale, opacity, left: `calc(50% + ${(i - mid) * 22}%)` }}
      className="absolute top-1/2 h-[60vh] max-h-[520px] w-[min(300px,80vw)] -translate-x-1/2 -translate-y-1/2 will-change-transform max-md:!left-1/2"
    >
    <motion.div
      style={{ y: innerY }}
      whileHover={{ scale: 1.025 }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: "spring", stiffness: 240, damping: 24, mass: 0.35 }}
      className="flex h-full w-full touch-manipulation flex-col rounded-[28px] bg-background p-7 text-foreground shadow-2xl"
    >
      <span className="hud self-start rounded-full border border-border px-3 py-1 text-[10px] text-primary">0{i + 1} // {c.tag}</span>
      <h3 className="display-title mt-3 text-4xl">{c.title}</h3>
      <p className="mt-4 text-sm text-muted-foreground">{c.copy}</p>
      {"stat" in c && c.stat && (
        <p className="mt-4 flex items-end gap-2">
          <span className="display-title text-4xl leading-none text-primary">{c.stat.v}</span>
          <span className="hud pb-0.5 text-[9px] text-muted-foreground">{c.stat.l}</span>
        </p>
      )}
      <div className="relative mt-auto h-36 rounded-2xl bg-primary/10 p-2">
        <c.Art />
        <a href="#projects" className="absolute bottom-2 left-2 flex items-center gap-1 rounded-full border border-foreground bg-background py-0.5 pl-3 pr-0.5 text-xs font-semibold">
          VIEW <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground"><ArrowRight className="h-3.5 w-3.5" strokeWidth={2.5} /></span>
        </a>
      </div>
    </motion.div>
    </motion.article>
  );
}

export function Expertise() {
  const wave1 = useRef<HTMLDivElement>(null);
  const { scrollYProgress: raw1 } = useScroll({ target: wave1, offset: ["start start", "end end"] });
  const smooth1 = useSpring(raw1, { stiffness: 72, damping: 32, mass: 0.45, restDelta: 0.001 });
  const scrollYProgress = useTransform(smooth1, (v) => v / SEQ);
  // Driven by raw scroll (no spring lag) and finished before the sticky unpins,
  // so the hand-off to the black section below has no visible seam.
  // Spread over ~150vh of scroll with a soft ease-in so the colour shift is gradual.
  const dark = useTransform(raw1, [0.7, 0.95], [0, 1], { ease: (t) => t * t * t * (t * (6 * t - 15) + 10) });

  // Phase 1: EXPERTISE reveals letter-by-letter left→right.
  // Phase 2: it dissolves away slowly, right→left, and is fully gone by ~0.40.
  // Phase 3: only then do the subtitle words fade in left→right, fully opaque by ~0.60.
  // Phase 4: as the first card climbs toward them, the words lift and dissolve right→left
  //          so no card ever crosses live text, then the cards settle into the clear space.
  const subY = useTransform(scrollYProgress, [CROSS - 0.11, CROSS + 0.02], ["0vh", "-30vh"]);

  return (
    <section id="expertise">
      <div ref={wave1} className="relative h-[600vh] bg-primary">
        <div className="sticky top-0 h-screen overflow-hidden">
          <div className="checker absolute inset-x-0 top-0 h-4" />
          <h2 className="display-title absolute inset-x-0 top-1/2 -translate-y-1/2 whitespace-nowrap text-center text-[24vw] text-primary-foreground md:text-[17vw]">
            <span className="display-tall inline-block [--display-sy:1.25]">
              <SweepWords text="EXPERTISE" progress={scrollYProgress} fadeIn={[0, 0.12]} fadeOut={[0.2, 0.34]} outDur={0.06} />
            </span>
          </h2>
          <motion.p
            style={{ y: subY }}
            className="absolute inset-x-0 top-1/2 -translate-y-1/2 px-6 text-center text-lg font-medium text-primary-foreground will-change-transform md:text-2xl"
          >
            <SweepWords text="A blend of system design, algorithmic thinking, and applied AI." progress={scrollYProgress} fadeIn={[0.42, 0.56]} fadeOut={SUB_OUT} outDur={0.03} />
          </motion.p>
          <motion.div style={{ opacity: dark, willChange: "opacity", transform: "translateZ(0)" }} className="pointer-events-none absolute inset-0 bg-background" />
          {CARDS.map((_, i) => (
            <FanCard key={i} i={i} progress={scrollYProgress} raw={smooth1} />
          ))}
        </div>
      </div>
    </section>
  );
}

// "Beyond the core stack": horizontal card track driven by vertical scroll.
export function BeyondCoreStack() {
  const wave2 = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [trackTravel, setTrackTravel] = useState(0);
  const { scrollYProgress: raw2 } = useScroll({ target: wave2, offset: ["start start", "end end"] });
  const p2 = useSpring(raw2, { stiffness: 72, damping: 32, mass: 0.45, restDelta: 0.001 });
  const x = useTransform(p2, [0, 1], [0, -trackTravel]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const measureTravel = () => {
      const viewport = track.parentElement;
      if (!viewport) return;
      setTrackTravel(Math.max(0, track.scrollWidth - viewport.clientWidth));
    };

    measureTravel();
    const observer = new ResizeObserver(measureTravel);
    observer.observe(track);
    if (track.parentElement) observer.observe(track.parentElement);
    window.addEventListener("resize", measureTravel);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measureTravel);
    };
  }, []);

  return (
    <section id="beyond">
      <div ref={wave2} className="relative h-[250vh] bg-background">
        <div className="radar-grid sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          <p className="hud px-8 text-xs md:px-16"><span className="text-primary">OTHER AREAS</span> ✦ OF EXPERTISE</p>
          <h3 className="display-title mt-3 px-8 text-6xl md:px-16 md:text-8xl">
            Beyond the <span className="text-primary">core stack</span>
          </h3>
          <motion.div ref={trackRef} style={{ x, willChange: "transform" }} className="mt-12 flex w-max gap-6 pl-8 pr-8 will-change-transform">
            {OTHER.map((o) => (
              <article key={o.n} className="relative flex min-h-[max(46vh,320px)] w-[min(420px,80vw)] shrink-0 flex-col overflow-hidden rounded-[28px] border border-border bg-card p-8">
                {/* Faint watermark behind the text. The logo is blue-on-white, so it is
                    inverted and screen-blended: the white drops out, the line art shows. */}
                {o.badge === "iitb" && (
                  <img
                    src={iitbLogo}
                    alt=""
                    aria-hidden
                    className="pointer-events-none absolute -right-6 -top-6 h-[52%] w-auto opacity-[0.16] mix-blend-screen [filter:grayscale(1)_invert(1)]"
                  />
                )}
                {o.badge === "mentor" && (
                  <div aria-hidden className="pointer-events-none absolute -right-6 -top-6 aspect-square h-[52%] opacity-[0.16]">
                    <MentorArt />
                  </div>
                )}
                {!o.badge && (
                  <>
                    <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full border-[24px] border-primary/20" />
                    <div className="absolute -right-4 -top-4 h-28 w-28 animate-spin-slow rounded-full border-2 border-dashed border-primary" />
                  </>
                )}
                <p className="hud relative text-sm text-primary">{o.n} //</p>
                <h4 className="display-title relative mt-14 text-4xl">{o.t}</h4>
                {o.m && <p className="hud relative mt-3 text-[10px] leading-relaxed text-primary">{o.m}</p>}
                <p className="relative mt-4 text-muted-foreground">{o.d}</p>
                {o.pts && (
                  <ul className="relative mt-4 space-y-2 text-sm text-muted-foreground">
                    {o.pts.map((pt) => (
                      <li key={pt} className="flex gap-2.5">
                        <span className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                )}
                {o.s && (
                  <div className="relative mt-auto flex items-end gap-3 pt-6">
                    <span className="display-title text-6xl leading-none text-primary">{o.s.v}</span>
                    <span className="hud pb-1 text-[10px] text-muted-foreground">{o.s.l}</span>
                  </div>
                )}
              </article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
