import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { DagArt, MeshArt, ServerArt } from "./Art";

const CARDS = [
  { tag: "Low-Latency SDE", title: "Backend & Distributed Systems", copy: "Engineering real-time event pipelines and microservices with FastAPI, RabbitMQ, and PostgreSQL.", Art: ServerArt },
  { tag: "Agentic AI & RAG", title: "Multi-Agent & LLM Systems", copy: "Building autonomous LangGraph & Google ADK workflows with 95%+ retrieval accuracy.", Art: DagArt },
  { tag: "GANs & Ensembles", title: "Deep Learning & Vision", copy: "Training StyleGAN, DCGAN, and LSTM Autoencoders in PyTorch with SHAP explainability.", Art: MeshArt },
];

const OTHER = [
  { n: "01", t: "Algorithms & Competitive Coding", d: "C++, data structures, LeetCode melon771." },
  { n: "02", t: "Real-Time Anomaly & Risk Engines", d: "50K+ event stream feature engineering." },
  { n: "03", t: "Synthetic Voice & Conversational AI", d: "Google Journey & Neural2 TTS pipelines." },
  { n: "04", t: "Executive Leadership & Outreach", d: "Institute Internship Coordinator @ IIT Bombay." },
];

function FanCard({ i, progress }: { i: number; progress: ReturnType<typeof useScroll>["scrollYProgress"] }) {
  const start = i * 0.18;
  const y = useTransform(progress, [start, start + 0.25], ["120vh", "0vh"]);
  const rotate = useTransform(progress, [start, start + 0.25], [20, (i - 1) * 7]);
  const c = CARDS[i]!;
  return (
    <motion.article
      style={{ y, rotate, left: `calc(50% + ${(i - 1) * 26}%)` }}
      className="absolute top-1/2 flex h-[60vh] max-h-[520px] w-[min(340px,80vw)] -translate-x-1/2 -translate-y-1/2 flex-col rounded-[28px] bg-background p-7 text-foreground shadow-2xl max-md:!left-1/2"
    >
      <p className="hud text-[10px] text-primary">0{i + 1} // {c.tag}</p>
      <h3 className="display-title mt-3 text-4xl">{c.title}</h3>
      <p className="mt-4 text-sm text-muted-foreground">{c.copy}</p>
      <div className="mt-auto h-36 rounded-2xl border border-border p-2">
        <c.Art />
      </div>
    </motion.article>
  );
}

export function Expertise() {
  const wave1 = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: wave1, offset: ["start start", "end end"] });
  const wave2 = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p2 } = useScroll({ target: wave2, offset: ["start start", "end end"] });
  const x = useTransform(p2, [0, 1], ["5%", "-65%"]);

  return (
    <section id="expertise">
      <div ref={wave1} className="relative h-[300vh] bg-primary">
        <div className="sticky top-0 h-screen overflow-hidden">
          <h2 className="display-title absolute inset-x-0 top-16 text-center text-[20vw] text-primary-foreground md:text-[14vw]">
            Expertise
          </h2>
          {[0, 1, 2].map((i) => (
            <FanCard key={i} i={i} progress={scrollYProgress} />
          ))}
        </div>
      </div>
      <div ref={wave2} className="relative h-[250vh] bg-background">
        <div className="radar-grid sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          <h3 className="display-title px-8 text-6xl md:px-16 md:text-8xl">
            Other areas <span className="text-primary">of expertise</span>
          </h3>
          <motion.div style={{ x }} className="mt-12 flex gap-6 pl-8">
            {OTHER.map((o) => (
              <article key={o.n} className="relative h-[46vh] min-h-[320px] w-[min(420px,80vw)] shrink-0 overflow-hidden rounded-[28px] border border-border bg-card p-8">
                <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full border-[24px] border-primary/20" />
                <div className="absolute -right-4 -top-4 h-28 w-28 animate-spin-slow rounded-full border-2 border-dashed border-primary" />
                <p className="hud text-sm text-primary">{o.n} //</p>
                <h4 className="display-title mt-20 text-4xl">{o.t}</h4>
                <p className="mt-4 text-muted-foreground">{o.d}</p>
              </article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
