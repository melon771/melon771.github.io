// Engineering vector art, all driven by currentColor + tokens.
export function ServerArt() {
  return (
    <svg viewBox="0 0 300 140" className="h-full w-full">
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${30 + i * 85} ${40 + (i % 2) * 18})`}>
          <polygon points="30,0 60,15 30,30 0,15" className="fill-primary" />
          <polygon points="0,15 30,30 30,70 0,55" className="fill-foreground" />
          <polygon points="60,15 30,30 30,70 60,55" className="fill-muted-foreground" />
          {[38, 48, 58].map((y) => (
            <line key={y} x1="5" y1={y - 15} x2="25" y2={y - 5} className="stroke-background" strokeWidth="2" />
          ))}
        </g>
      ))}
      <path d="M60 120 H240" className="stroke-primary" strokeWidth="3" strokeDasharray="10 6" />
      <path d="M0 132 H300" className="stroke-foreground" strokeWidth="1" />
    </svg>
  );
}
export function DagArt() {
  const nodes: [number, number][] = [
    [40, 70], [110, 30], [110, 110], [190, 70], [260, 35], [260, 105],
  ];
  const edges: [number, number][] = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5]];
  const hex = (x: number, y: number) =>
    Array.from({ length: 6 }, (_, i) => `${x + 18 * Math.cos((Math.PI / 3) * i)},${y + 18 * Math.sin((Math.PI / 3) * i)}`).join(" ");
  return (
    <svg viewBox="0 0 300 140" className="h-full w-full">
      {edges.map(([a, b]) => (
        <line key={`${a}${b}`} x1={nodes[a]![0]} y1={nodes[a]![1]} x2={nodes[b]![0]} y2={nodes[b]![1]} className="stroke-foreground" strokeWidth="2" />
      ))}
      {nodes.map(([x, y], i) => (
        <polygon key={i} points={hex(x, y)} className={i === 3 ? "fill-primary" : "fill-background stroke-primary"} strokeWidth="3" />
      ))}
    </svg>
  );
}
export function MeshArt() {
  const rows = 9, cols = 16;
  const lines: string[] = [];
  for (let r = 0; r < rows; r++) {
    let d = "";
    for (let c = 0; c <= cols; c++) {
      const x = 10 + c * 18 + r * 4;
      const y = 30 + r * 11 + Math.sin(c * 0.6 + r * 0.5) * 10;
      d += `${c ? "L" : "M"}${x} ${y} `;
    }
    lines.push(d);
  }
  return (
    <svg viewBox="0 0 320 140" className="h-full w-full">
      {lines.map((d, i) => (
        <path key={i} d={d} fill="none" className={i % 3 === 0 ? "stroke-primary" : "stroke-foreground"} strokeWidth={i % 3 === 0 ? 2 : 1} />
      ))}
    </svg>
  );
}

export function CircuitCard({ variant }: { variant: number }) {
  if (variant === 1)
    return (
      <div className="hud grid h-full grid-cols-6 place-items-center p-3 text-[10px] text-primary">
        {Array.from({ length: 36 }).map((_, i) => (
          <span key={i}>{(i * 7) % 3 ? "1" : "0"}</span>
        ))}
      </div>
    );
  if (variant === 2) return <div className="h-full p-3 text-primary"><MeshArt /></div>;
  if (variant === 3) return <div className="h-full p-3"><DagArt /></div>;
  return (
    <svg viewBox="0 0 100 140" className="h-full w-full">
      <path d="M10 20 H50 V60 H90 M10 80 H30 V120 H90 M70 10 V60" fill="none" className="stroke-primary" strokeWidth="3" />
      {[[50, 20], [90, 60], [30, 120], [70, 10]].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="5" className="fill-foreground" />
      ))}
    </svg>
  );
}
