import { createFileRoute, useNavigate, useRouterState } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { Preloader } from "@/components/portfolio/Preloader";
import { Header } from "@/components/portfolio/Header";
import { Hero } from "@/components/portfolio/Hero";
import { AboutTeaser } from "@/components/portfolio/AboutTeaser";
import { Expertise } from "@/components/portfolio/Expertise";
import { Projects } from "@/components/portfolio/Projects";
import { Toolbox } from "@/components/portfolio/Toolbox";
import { Footer } from "@/components/portfolio/Footer";

// The hash the document was opened with. A refresh keeps it, so the landing
// page drops it and starts at the top instead of resuming mid-page.
const BOOT_HASH =
  typeof window === "undefined" ? "" : window.location.hash.replace(/^#/, "");

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Yash Shende — Software Engineer | IIT Bombay" },
      { name: "description", content: "Low-latency backends and multi-agent AI systems. IIT Bombay, incoming SDE intern at InMobi." },
      { property: "og:title", content: "Yash Shende — Software Engineer" },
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
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [hash, navigate]);

  return (
    <main>
      <Preloader onDone={done} />
      <Header />
      <Hero ready={ready} />
      <AboutTeaser />
      <Expertise />
      <Toolbox />
      <Projects />
      <Footer />
    </main>
  );
}
