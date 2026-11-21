import { useEffect, useRef, useState } from "react";

const TRAIL = 20;

// Replaces the native cursor with a yellow dot plus a fading trail.
// The dot grows over clickable things. Only on devices with a fine pointer (mouse/trackpad).
export function CursorDot() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const trailRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);
    document.documentElement.classList.add("custom-cursor");

    const mouse = { x: -100, y: -100 };
    const pts = Array.from({ length: TRAIL }, () => ({ x: -100, y: -100 }));
    let hover = false;
    let visible = false;
    let raf = 0;

    const move = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (!visible) {
        visible = true;
        pts.forEach((p) => { p.x = mouse.x; p.y = mouse.y; });
      }
      const t = e.target as Element | null;
      hover = !!t?.closest?.("a, button, [role='button'], input, select, textarea, label, summary");
    };
    const leave = () => { visible = false; };

    const tick = () => {
      const dot = dotRef.current;
      if (dot) {
        dot.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`;
        dot.style.opacity = visible ? (hover ? "0.55" : "1") : "0";
      }
      if (innerRef.current) innerRef.current.style.transform = `scale(${hover ? 2.6 : 1})`;
      // Each trail dot eases toward the one in front of it.
      let lead = mouse;
      pts.forEach((p, i) => {
        p.x += (lead.x - p.x) * 0.28;
        p.y += (lead.y - p.y) * 0.28;
        lead = p;
        const el = trailRefs.current[i];
        if (el) {
          const k = 1 - (i + 1) / (TRAIL + 1);
          el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) scale(${k})`;
          el.style.opacity = visible && !hover ? String(k * 0.6) : "0";
        }
      });
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseleave", leave);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
      document.documentElement.classList.remove("custom-cursor");
    };
  }, []);

  if (!enabled) return null;
  return (
    <div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[9999]">
      {Array.from({ length: TRAIL }, (_, i) => (
        <div
          key={i}
          ref={(el) => { trailRefs.current[i] = el; }}
          className="absolute left-0 top-0 -ml-1.5 -mt-1.5 h-3 w-3 rounded-full bg-primary opacity-0 will-change-transform"
        />
      ))}
      <div ref={dotRef} className="absolute left-0 top-0 opacity-0 transition-opacity duration-300 will-change-transform">
        <div ref={innerRef} className="-ml-1.5 -mt-1.5 h-3 w-3 rounded-full bg-primary transition-transform duration-300 ease-out" />
      </div>
    </div>
  );
}
