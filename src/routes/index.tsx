import { createFileRoute, useNavigate, useRouterState } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { Preloader } from "@/components/portfolio/Preloader";
import { Header } from "@/components/portfolio/Header";
import { Hero } from "@/components/portfolio/Hero";
import { AboutTeaser } from "@/components/portfolio/AboutTeaser";
import { BeyondCoreStack, Expertise } from "@/components/portfolio/Expertise";
import { Projects } from "@/components/portfolio/Projects";
import { Toolbox } from "@/components/portfolio/Toolbox";
import { Footer } from "@/components/portfolio/Footer";
import { useWipe } from "@/components/StripWipe";

// The hash the document itself was opened with, read from the navigation entry so
// a lazily loaded route module can't mistake an in-app jump for a direct landing load.
const BOOT_HASH = (() => {
  if (typeof window === "undefined") return "";
  const entry = performance.getEntriesByType("navigation")[0] as
    | PerformanceNavigationTiming
    | undefined;
  const href = entry?.name || window.location.href;
  return new URL(href, window.location.href).hash.replace(/^#/, "");
})();

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Yash Shende — Software Developer | IIT Bombay" },
      { name: "description", content: "Low-latency backends and multi-agent AI systems. IIT Bombay, incoming SDE intern at InMobi." },
      { property: "og:title", content: "Yash Shende — Software Developer" },
      { property: "og:description", content: "Low-latency backends and multi-agent AI systems by Yash Shende." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [ready, setReady] = useState(false);
  const done = useCallback(() => setReady(true), []);
  const navigate = useNavigate();
  const hash = useRouterState({ select: (s) => s.location.hash });
  const first = useRef(true);
  const { phase } = useWipe();
  const phaseRef = useRef(phase);
  phaseRef.current = phase;

  useEffect(() => {
    const isBoot = first.current;
    first.current = false;

    // Opened (or refreshed) straight onto a section: start at the top instead.
    if (isBoot && hash === BOOT_HASH) {
      if (BOOT_HASH) {
        window.scrollTo(0, 0);
        void navigate({ to: "/", hash: "", replace: true });
      }
      return;
    }

    if (hash) {
      const id = decodeURIComponent(hash);
      // Mid-wipe the jump has to be instant: a smooth glide would still be
      // running while the strips lift off the new page.
      document.getElementById(id)?.scrollIntoView({
        behavior: phaseRef.current === "idle" ? "smooth" : "auto",
        block: "start",
      });
    }
  }, [hash, navigate]);

  return (
    <main>
      <Preloader onDone={done} />
      <Header />
      <Hero ready={ready} />
      <AboutTeaser />
      <Expertise />
      <Projects />
      <Toolbox />
      <BeyondCoreStack />
      <Footer />
    </main>
  );
}
