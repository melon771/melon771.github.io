import { useEffect, useRef } from "react";

const LABELS = ["PyTorch", "FastAPI", "LangGraph", "RabbitMQ", "C++", "Docker"];

function icosahedron() {
  const t = (1 + Math.sqrt(5)) / 2;
  const v = [
    [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
    [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
    [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
  ].map(([x, y, z]) => {
    if (x === undefined || y === undefined || z === undefined) return [0, 0, 0] as const;
    const l = Math.hypot(x, y, z);
    return [x / l, y / l, z / l] as const;
  });
  const edges: [number, number][] = [];
  for (let i = 0; i < 12; i++)
    for (let j = i + 1; j < 12; j++) {
      const d = Math.hypot(v[i]![0] - v[j]![0], v[i]![1] - v[j]![1], v[i]![2] - v[j]![2]);
      if (d < 1.1) edges.push([i, j]);
    }
  return { v, edges };
}

export function TensorCore() {
  const ref = useRef<HTMLCanvasElement>(null);
  const labelRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    // canvas needs plain colour strings (matches --primary / --foreground)
    const gold = "#FFD600";
    const white = "#FFFFFF";
    const { v, edges } = icosahedron();
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    let raf = 0;
    const onMove = (e: MouseEvent) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 0.9;
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 0.9;
    };
    window.addEventListener("mousemove", onMove);

    const resize = () => {
      // offset sizes ignore parent CSS scale (zoom-in), so labels stay aligned
      canvas.width = canvas.offsetWidth * devicePixelRatio;
      canvas.height = canvas.offsetHeight * devicePixelRatio;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    window.addEventListener("resize", resize);

    const draw = (time: number) => {
      const t = time / 1000;
      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;
      const W = canvas.width, H = canvas.height;
      const R = Math.min(W, H) * 0.32;
      const cx = W / 2, cy = H / 2;
      ctx.clearRect(0, 0, W, H);
      const ay = t * 0.35 + mouse.x, ax = 0.35 + mouse.y;
      const project = (p: readonly number[], scale = 1) => {
        let [x, y, z] = p.map((n) => n * scale) as [number, number, number];
        const cy1 = Math.cos(ay), sy1 = Math.sin(ay);
        [x, z] = [x * cy1 + z * sy1, -x * sy1 + z * cy1];
        const cx1 = Math.cos(ax), sx1 = Math.sin(ax);
        [y, z] = [y * cx1 - z * sx1, y * sx1 + z * cx1];
        const f = 3 / (3 + z);
        return [cx + x * R * f, cy + y * R * f, z, f] as [number, number, number, number];
      };
      // glow
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.5);
      g.addColorStop(0, "rgba(255,214,0,0.28)");
      g.addColorStop(1, "rgba(255,214,0,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      // morph
      const morph = v.map((p, i) => {
        const s = 1 + Math.sin(t * 1.6 + i) * 0.08;
        return project(p, s);
      });
      ctx.lineWidth = 1.5 * devicePixelRatio;
      ctx.strokeStyle = white;
      edges.forEach(([a, b]) => {
        ctx.globalAlpha = 0.35 + 0.5 * ((morph[a]![3] + morph[b]![3]) / 2 - 0.7);
        ctx.beginPath();
        ctx.moveTo(morph[a]![0], morph[a]![1]);
        ctx.lineTo(morph[b]![0], morph[b]![1]);
        ctx.stroke();
      });
      ctx.globalAlpha = 1;
      // packets along edges
      ctx.fillStyle = gold;
      edges.forEach(([a, b], i) => {
        if (i % 3) return;
        const k = (t * 0.6 + i * 0.13) % 1;
        ctx.beginPath();
        ctx.arc(morph[a]![0] + (morph[b]![0] - morph[a]![0]) * k, morph[a]![1] + (morph[b]![1] - morph[a]![1]) * k, 3 * devicePixelRatio, 0, 7);
        ctx.fill();
      });
      morph.forEach((m) => {
        ctx.fillStyle = white;
        ctx.beginPath();
        ctx.arc(m[0], m[1], 3.5 * devicePixelRatio * m[3], 0, 7);
        ctx.fill();
      });
      // rings
      [
        { tilt: 1.1, dir: 1, r: 1.55 },
        { tilt: -0.7, dir: -1, r: 1.75 },
      ].forEach((ring, ri) => {
        ctx.strokeStyle = gold;
        ctx.globalAlpha = 0.7;
        ctx.beginPath();
        const pts: [number, number, number, number][] = [];
        for (let i = 0; i <= 64; i++) {
          const a = (i / 64) * Math.PI * 2;
          const x = Math.cos(a) * ring.r, y0 = Math.sin(a) * ring.r;
          const y = y0 * Math.cos(ring.tilt), z = y0 * Math.sin(ring.tilt);
          const ca = Math.cos(t * 0.5 * ring.dir), sa = Math.sin(t * 0.5 * ring.dir);
          const p = project([x * ca - z * sa, y, x * sa + z * ca]);
          pts.push(p);
          if (i === 0) ctx.moveTo(p[0], p[1]);
          else ctx.lineTo(p[0], p[1]);
        }
        ctx.stroke();
        ctx.globalAlpha = 1;
        for (let k = 0; k < 3; k++) {
          const idx = Math.floor(((t * 0.15 * (ri + 1) + k / 3) % 1) * 64);
          const p = pts[idx]!;
          ctx.fillStyle = gold;
          ctx.beginPath();
          ctx.arc(p[0], p[1], 5 * devicePixelRatio, 0, 7);
          ctx.fill();
        }
      });
      // labels
      const anchors = [0, 3, 5, 6, 8, 11];
      anchors.forEach((vi, li) => {
        const el = labelRefs.current[li];
        if (!el) return;
        const m = morph[vi]!;
        el.style.transform = `translate(${m[0] / devicePixelRatio}px, ${m[1] / devicePixelRatio}px) translate(-50%, -160%)`;
        el.style.opacity = String(Math.max(0.25, Math.min(1, (m[3] - 0.6) * 2.5)));
      });
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", resize);
      ro.disconnect();
    };
  }, []);

  return (
    <div className="relative h-full w-full">
      <canvas ref={ref} className="h-full w-full" />
      {LABELS.map((l, i) => (
        <span
          key={l}
          ref={(el) => {
            labelRefs.current[i] = el;
          }}
          className="hud pointer-events-auto absolute left-0 top-0 rounded-full border border-primary bg-background/80 px-2 py-0.5 text-[10px] text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          {l}
        </span>
      ))}
    </div>
  );
}
