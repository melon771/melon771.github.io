import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useState } from "react";
import { Preloader } from "@/components/portfolio/Preloader";
import { Header } from "@/components/portfolio/Header";
import { Hero } from "@/components/portfolio/Hero";
import { AboutTeaser } from "@/components/portfolio/AboutTeaser";
import { Expertise } from "@/components/portfolio/Expertise";
import { Projects } from "@/components/portfolio/Projects";
import { Toolbox } from "@/components/portfolio/Toolbox";
import { Footer } from "@/components/portfolio/Footer";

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
