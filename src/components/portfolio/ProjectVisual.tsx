// Hand-drawn SVG illustrations, one per project, showing what each project does.
// All values are fixed (no Math.random) so server and client render identically.

const P = "var(--color-primary)";
const A = "var(--color-accent)";
const L = "var(--color-lime)";
const FG = "var(--color-foreground)";
const MUTED = "var(--color-muted-foreground)";
const LINE = "var(--color-border)";
const CARD = "var(--color-card)";
const BG = "var(--color-background)";

const mono = { fontFamily: "var(--font-mono)", fontSize: 9, letterSpacing: "0.08em" } as const;

function Frame({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 400 260" className="h-full w-full" role="img" aria-label={label}>
      <rect x="0" y="0" width="400" height="260" rx="14" fill={BG} />
      {children}
    </svg>
  );
}

// Deterministic pseudo-random sequence for chart shapes.
const seq = (n: number, seed: number) =>
  Array.from({ length: n }, (_, i) => {
    const x = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453;
    return x - Math.floor(x);
  });

function ForexGuard() {
  const vals = seq(40, 3).map((v, i) => (i === 13 || i === 29 ? 0.88 + v * 0.08 : 0.15 + v * 0.4));
  const x = (i: number) => 24 + i * 9;
  const y = (v: number) => 150 - v * 120;
  const pts = vals.map((v, i) => `${x(i)},${y(v)}`).join(" ");
  return (
    <Frame label="Live risk score chart with alerts above the 0.75 threshold">
      <text x="24" y="24" fill={MUTED} style={mono}>RISK SCORE · LIVE STREAM</text>
      <line x1="24" x2="376" y1={y(0.75)} y2={y(0.75)} stroke={A} strokeDasharray="4 4" />
      <text x="376" y={y(0.75) - 5} fill={A} style={mono} textAnchor="end">ALERT 0.75</text>
      <polyline points={pts} fill="none" stroke={P} strokeWidth="2" strokeLinejoin="round" />
      {vals.map((v, i) => v > 0.75 && <circle key={i} cx={x(i)} cy={y(v)} r="5" fill={A} />)}
      {[
        ["TRADER 4821", "0.93", "IP DEVIATION"],
        ["TRADER 1207", "0.89", "PNL VOLATILITY"],
      ].map(([t, s, why], k) => (
        <g key={t} transform={`translate(24 ${172 + k * 38})`}>
          <rect width="352" height="30" rx="8" fill={CARD} stroke={LINE} />
          <circle cx="16" cy="15" r="4" fill={A} />
          <text x="30" y="19" fill={FG} style={mono}>{t}</text>
          <text x="170" y="19" fill={A} style={mono}>{s}</text>
          <text x="340" y="19" fill={MUTED} style={mono} textAnchor="end">SHAP: {why}</text>
        </g>
      ))}
    </Frame>
  );
}

function Agentic() {
  return (
    <Frame label="Video player with generated summary and quiz">
      <rect x="20" y="20" width="200" height="120" rx="10" fill={CARD} stroke={LINE} />
      <circle cx="120" cy="72" r="18" fill={P} />
      <path d="M114 62 L130 72 L114 82 Z" fill={BG} />
      <rect x="32" y="122" width="176" height="4" rx="2" fill={LINE} />
      <rect x="32" y="122" width="70" height="4" rx="2" fill={P} />
      <text x="236" y="32" fill={P} style={mono}>SUMMARY</text>
      {[150, 128, 140, 96, 132].map((w, i) => (
        <rect key={i} x="236" y={44 + i * 16} width={w} height="7" rx="3.5" fill={i === 3 ? MUTED : LINE} opacity={i === 3 ? 0.6 : 1} />
      ))}
      <rect x="20" y="156" width="360" height="86" rx="10" fill={CARD} stroke={LINE} />
      <text x="34" y="176" fill={P} style={mono}>QUIZ · Q3 OF 5</text>
      <rect x="34" y="184" width="220" height="7" rx="3.5" fill={FG} opacity="0.8" />
      {["A", "B", "C", "D"].map((o, i) => (
        <g key={o} transform={`translate(${34 + i * 86} 204)`}>
          <rect width="76" height="26" rx="13" fill={i === 1 ? P : "none"} stroke={i === 1 ? P : LINE} />
          <text x="38" y="17" fill={i === 1 ? BG : MUTED} style={mono} textAnchor="middle">{o}</text>
        </g>
      ))}
    </Frame>
  );
}

function RLArena() {
  const cols = 22, rows = 12, s = 16, ox = 24, oy = 34;
  const owner = (c: number, r: number) => {
    if (c >= 2 && c <= 8 && r >= 2 && r <= 7) return 1;
    if (c >= 13 && c <= 19 && r >= 5 && r <= 10 && !(c > 17 && r < 7)) return 2;
    return 0;
  };
  const trail = [[9, 4], [10, 4], [11, 4], [12, 4], [12, 3], [12, 2], [11, 2]];
  return (
    <Frame label="Territory-capture game grid with two players and a trail">
      <text x="24" y="24" fill={MUTED} style={mono}>EPISODE 4,812 · PPO AGENT</text>
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((__, c) => {
          const o = owner(c, r);
          return (
            <rect key={`${c}-${r}`} x={ox + c * s} y={oy + r * s} width={s - 2} height={s - 2} rx="2"
              fill={o === 1 ? P : o === 2 ? L : CARD} opacity={o ? 0.9 : 1} />
          );
        }),
      )}
      {trail.map(([c, r], i) => (
        <rect key={i} x={ox + c! * s + 3} y={oy + r! * s + 3} width={s - 8} height={s - 8} rx="2" fill="none" stroke={P} strokeWidth="2" strokeDasharray="2 2" />
      ))}
      <circle cx={ox + 11 * s + 7} cy={oy + 2 * s + 7} r="6" fill={FG} />
      <circle cx={ox + 13 * s + 7} cy={oy + 5 * s + 7} r="6" fill={FG} opacity="0.7" />
    </Frame>
  );
}

function StockTrader() {
  const n = 36;
  const noise = seq(n, 9);
  const agent = noise.map((v, i) => 170 - i * 3.2 - (v - 0.5) * 18);
  const hold = noise.map((v, i) => 172 - i * 1.4 - Math.sin(i / 3) * 10 - (v - 0.5) * 8);
  const x = (i: number) => 24 + i * 10;
  const line = (arr: number[]) => arr.map((v, i) => `${x(i)},${v}`).join(" ");
  return (
    <Frame label="Equity curve of the RL agent versus buy-and-hold">
      <text x="24" y="24" fill={MUTED} style={mono}>BACKTEST · EQUITY CURVE</text>
      {[60, 100, 140, 180].map((gy) => <line key={gy} x1="24" x2="376" y1={gy} y2={gy} stroke={LINE} />)}
      <polyline points={line(hold)} fill="none" stroke={MUTED} strokeWidth="1.5" strokeDasharray="4 3" />
      <polyline points={line(agent)} fill="none" stroke={P} strokeWidth="2.5" strokeLinejoin="round" />
      {[[6, "B"], [14, "S"], [19, "B"], [30, "S"]].map(([i, t]) => (
        <g key={i as number} transform={`translate(${x(i as number)} ${agent[i as number]})`}>
          <circle r="7" fill={t === "B" ? L : A} />
          <text y="3" fill={BG} style={{ ...mono, fontSize: 8 }} textAnchor="middle">{t}</text>
        </g>
      ))}
      <text x="370" y={agent[n - 1]! - 10} fill={P} style={{ ...mono, fontSize: 12 }} textAnchor="end">+18.6%</text>
      <text x="370" y={hold[n - 1]! + 18} fill={MUTED} style={mono} textAnchor="end">BUY & HOLD</text>
      {[["SHARPE", "1.42"], ["MAX DD", "12.6%"]].map(([k, v], i) => (
        <g key={k} transform={`translate(${24 + i * 112} 208)`}>
          <rect width="102" height="34" rx="10" fill={CARD} stroke={LINE} />
          <text x="12" y="15" fill={MUTED} style={{ ...mono, fontSize: 8 }}>{k}</text>
          <text x="12" y="28" fill={FG} style={mono}>{v}</text>
        </g>
      ))}
    </Frame>
  );
}

function InfoMe() {
  const wave = seq(48, 5);
  return (
    <Frame label="Personalised content feed and AI voice persona waveform">
      <text x="24" y="24" fill={MUTED} style={mono}>FOR YOU</text>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(24 ${34 + i * 46})`}>
          <rect width="168" height="38" rx="9" fill={CARD} stroke={i === 0 ? P : LINE} />
          <rect x="8" y="8" width="22" height="22" rx="6" fill={i === 0 ? P : LINE} />
          <rect x="38" y="11" width={100 - i * 16} height="6" rx="3" fill={FG} opacity="0.75" />
          <rect x="38" y="23" width={70 - i * 10} height="5" rx="2.5" fill={MUTED} opacity="0.5" />
        </g>
      ))}
      <text x="212" y="24" fill={MUTED} style={mono}>VOICE PERSONAS</text>
      {["EN", "HI", "FR", "ES", "DE"].map((l, i) => (
        <g key={l} transform={`translate(${226 + (i % 3) * 52} ${48 + Math.floor(i / 3) * 52})`}>
          <circle r="18" fill={i === 1 ? P : CARD} stroke={i === 1 ? P : LINE} />
          <text y="3" fill={i === 1 ? BG : FG} style={mono} textAnchor="middle">{l}</text>
        </g>
      ))}
      <rect x="24" y="182" width="352" height="58" rx="10" fill={CARD} stroke={LINE} />
      {wave.map((v, i) => {
        const h = 6 + v * 34 * Math.sin((i / 47) * Math.PI);
        return <rect key={i} x={38 + i * 6.9} y={211 - h / 2} width="3.5" height={h} rx="1.75" fill={i < 30 ? P : MUTED} opacity={i < 30 ? 1 : 0.5} />;
      })}
    </Frame>
  );
}

function Pixels() {
  const noise = seq(64, 2);
  const tile = (ox: number, stage: number) => (
    <g transform={`translate(${ox} 52)`}>
      <rect width="104" height="128" rx="10" fill={CARD} stroke={LINE} />
      {stage === 0 &&
        noise.map((v, i) => (
          <rect key={i} x={8 + (i % 8) * 11} y={12 + Math.floor(i / 8) * 13} width="10" height="12" fill={FG} opacity={0.1 + v * 0.6} />
        ))}
      {stage > 0 && (
        <g opacity={stage === 1 ? 0.55 : 1}>
          <ellipse cx="52" cy="58" rx={stage === 1 ? 30 : 26} ry={stage === 1 ? 36 : 32} fill={P} opacity={stage === 1 ? 0.5 : 0.85} />
          <path d="M14 128 C20 96 40 90 52 90 C64 90 84 96 90 128 Z" fill={P} opacity={stage === 1 ? 0.35 : 0.7} />
          {stage === 2 && (
            <>
              <circle cx="42" cy="54" r="3" fill={BG} />
              <circle cx="62" cy="54" r="3" fill={BG} />
              <path d="M44 72 Q52 78 60 72" stroke={BG} strokeWidth="2.5" fill="none" strokeLinecap="round" />
            </>
          )}
        </g>
      )}
    </g>
  );
  return (
    <Frame label="Random noise turning into a generated face">
      <text x="24" y="30" fill={MUTED} style={mono}>NOISE → GENERATOR → FACE</text>
      {tile(24, 0)}
      {tile(148, 1)}
      {tile(272, 2)}
      {[128, 252].map((ax) => <path key={ax} d={`M${ax} 116 l14 0 m-5 -5 l5 5 l-5 5`} stroke={P} strokeWidth="2" fill="none" />)}
      {["EPOCH 0", "EPOCH 20", "FID 20"].map((t, i) => (
        <text key={t} x={76 + i * 124} y="204" fill={i === 2 ? P : MUTED} style={mono} textAnchor="middle">{t}</text>
      ))}
    </Frame>
  );
}

function Translation() {
  const en = ["The", "cat", "sleeps", "here"];
  const fr = ["Le", "chat", "dort", "ici"];
  const links: [number, number, number][] = [[0, 0, 1], [1, 1, 1], [2, 2, 1], [3, 3, 1], [1, 0, 0.3], [2, 1, 0.25], [0, 1, 0.2], [3, 2, 0.2]];
  const ex = (i: number) => 52 + i * 92;
  return (
    <Frame label="Attention links between English and French words">
      <text x="24" y="24" fill={MUTED} style={mono}>ATTENTION · EN → FR</text>
      {links.map(([a, b, w], k) => (
        <path key={k} d={`M${ex(a)} 82 C${ex(a)} 130 ${ex(b)} 130 ${ex(b)} 178`} stroke={P} strokeWidth={1 + w * 3} opacity={0.2 + w * 0.7} fill="none" />
      ))}
      {en.map((t, i) => (
        <g key={t} transform={`translate(${ex(i)} 64)`}>
          <rect x="-38" y="-16" width="76" height="32" rx="16" fill={CARD} stroke={LINE} />
          <text y="4" fill={FG} style={{ ...mono, fontSize: 11 }} textAnchor="middle">{t}</text>
        </g>
      ))}
      {fr.map((t, i) => (
        <g key={t} transform={`translate(${ex(i)} 196)`}>
          <rect x="-38" y="-16" width="76" height="32" rx="16" fill={P} />
          <text y="4" fill={BG} style={{ ...mono, fontSize: 11 }} textAnchor="middle">{t}</text>
        </g>
      ))}
    </Frame>
  );
}

function Segmentation() {
  const panel = (ox: number, name: string, miou: number, tight: boolean) => (
    <g transform={`translate(${ox} 36)`}>
      <rect width="168" height="150" rx="10" fill={CARD} stroke={LINE} />
      <path d="M0 120 L50 80 L90 104 L130 70 L168 96 L168 140 Q168 150 158 150 L10 150 Q0 150 0 140 Z" fill={LINE} opacity="0.6" />
      <path
        d={tight ? "M58 128 C52 96 60 70 84 62 C108 70 116 96 110 128 Z" : "M54 130 C46 92 58 64 84 58 C112 64 122 94 114 130 Z"}
        fill={tight ? P : L}
        opacity="0.55"
        stroke={tight ? P : L}
        strokeWidth="2"
      />
      <circle cx="84" cy="50" r="12" fill={tight ? P : L} opacity="0.55" stroke={tight ? P : L} strokeWidth="2" />
      <text x="12" y="20" fill={FG} style={mono}>{name}</text>
      <text x="0" y="172" fill={MUTED} style={mono}>mIoU</text>
      <rect x="40" y="165" width="128" height="8" rx="4" fill={LINE} />
      <rect x="40" y="165" width={128 * miou} height="8" rx="4" fill={tight ? P : L} />
    </g>
  );
  return (
    <Frame label="Segmentation masks from U-Net and SAM side by side">
      <text x="24" y="24" fill={MUTED} style={mono}>PASCAL VOC 2012 · SEGMENTATION</text>
      {panel(24, "U-NET", 0.72, true)}
      {panel(208, "SAM · ZERO-SHOT", 0.64, false)}
    </Frame>
  );
}

function Placement() {
  const bars = [0.52, 0.6, 0.66, 0.78];
  return (
    <Frame label="Internship numbers growing year on year">
      <text x="24" y="24" fill={MUTED} style={mono}>INTERNSHIPS · YEAR ON YEAR</text>
      {bars.map((b, i) => (
        <g key={i} transform={`translate(${36 + i * 62} 0)`}>
          <rect x="0" y={210 - b * 170} width="40" height={b * 170} rx="8" fill={i === 3 ? P : CARD} stroke={i === 3 ? P : LINE} />
          <text x="20" y="228" fill={MUTED} style={mono} textAnchor="middle">{`'${23 + i}`}</text>
        </g>
      ))}
      <text x="222" y={210 - 0.78 * 170 - 10} fill={P} style={{ ...mono, fontSize: 12 }} textAnchor="middle">+18%</text>
      {[[318, 70], [356, 112], [300, 140], [350, 176], [320, 206]].map(([cx, cy], i, arr) => (
        <g key={i}>
          {i > 0 && <line x1={arr[0]![0]} y1={arr[0]![1]} x2={cx} y2={cy} stroke={LINE} />}
        </g>
      ))}
      {[[318, 70], [356, 112], [300, 140], [350, 176], [320, 206]].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={i === 0 ? 10 : 6} fill={i === 0 ? P : CARD} stroke={P} strokeWidth="1.5" />
      ))}
      <text x="330" y="48" fill={MUTED} style={mono} textAnchor="middle">250+ COS</text>
    </Frame>
  );
}

// Two robots exchanging messages; one sees a target through its camera cone.
function Research() {
  const robot = (x: number, y: number, lit: boolean) => (
    <g transform={`translate(${x} ${y})`}>
      <line x1="0" y1="-30" x2="0" y2="-42" stroke={lit ? P : LINE} strokeWidth="2" />
      <circle cx="0" cy="-45" r="4" fill={lit ? P : CARD} stroke={lit ? P : LINE} strokeWidth="2" />
      <rect x="-26" y="-30" width="52" height="40" rx="10" fill={CARD} stroke={lit ? P : LINE} strokeWidth="2" />
      <circle cx="-10" cy="-10" r="5" fill={lit ? P : FG} />
      <circle cx="10" cy="-10" r="5" fill={lit ? P : FG} />
      <rect x="-20" y="14" width="40" height="22" rx="6" fill={CARD} stroke={LINE} strokeWidth="2" />
      <circle cx="-12" cy="40" r="5" fill={LINE} />
      <circle cx="12" cy="40" r="5" fill={LINE} />
    </g>
  );
  return (
    <Frame label="Two robots exchanging messages while one tracks a target with its camera">
      <text x="24" y="24" fill={MUTED} style={mono}>UGA · RL · ROBOT COMMUNICATION</text>
      {/* camera cone from the left robot toward a target */}
      <path d="M96 140 L206 196 L206 236 Z" fill={P} opacity="0.12" />
      <rect x="196" y="204" width="22" height="22" rx="3" fill="none" stroke={P} strokeWidth="2" strokeDasharray="4 3" />
      <text x="224" y="220" fill={MUTED} style={mono}>TARGET</text>
      {robot(96, 130, true)}
      {robot(304, 130, false)}
      {/* message packets between the robots */}
      <path d="M134 96 Q200 58 266 96" fill="none" stroke={P} strokeWidth="2" strokeDasharray="5 5" />
      <path d="M266 116 Q200 150 134 116" fill="none" stroke={LINE} strokeWidth="2" strokeDasharray="5 5" />
      {[[168, 80], [200, 70], [232, 80]].map(([cx, cy], i) => (
        <rect key={i} x={cx! - 6} y={cy! - 4} width="12" height="8" rx="2" fill={P} />
      ))}
      <text x="200" y="52" fill={FG} style={mono} textAnchor="middle">MSG</text>
    </Frame>
  );
}

const VISUALS: Record<string, () => React.JSX.Element> = {
  forexguard: ForexGuard,
  "agentic-autoflows": Agentic,
  "rl-arena": RLArena,
  "rl-stock-trading": StockTrader,
  "info-me": InfoMe,
  "pixels-from-noise": Pixels,
  "neural-translation": Translation,
  "segmentation-benchmark": Segmentation,
  "iitb-placement-cell": Placement,
  "uga-research": Research,
};

// Real screenshots win: put a file at public/projects/<slug>.<ext> and list it here.
const IMAGES: Record<string, string> = {
  forexguard: "/projects/forexguard.png",
  "agentic-autoflows": "/projects/agentic-autoflows.png",
  "rl-stock-trading": "/projects/rl-stock-trading.png",
  "pixels-from-noise": "/projects/pixels-from-noise.png",
  "neural-translation": "/projects/neural-translation.png",
};

// Cards show one bold panel cropped from the full figure; project pages show the whole thing.
const CARD_CROPS = new Set(["forexguard", "agentic-autoflows", "rl-stock-trading", "neural-translation"]);

export function ProjectVisual({ slug, variant = "full" }: { slug: string; variant?: "card" | "full" }) {
  const full = IMAGES[slug];
  const img = full && variant === "card" && CARD_CROPS.has(slug) ? full.replace(/\.png$/, "-card.png") : full;
  if (img) return <img src={img} alt="" loading="lazy" className="block h-auto w-full" />;
  const V = VISUALS[slug];
  return V ? <V /> : null;
}
