export const EMAIL = "yashshende296@gmail.com";

export const LINKS = [
  { label: "GITHUB", href: "https://github.com/melon771" },
  { label: "LEETCODE", href: "https://leetcode.com/u/melon771" },
  { label: "LINKEDIN", href: "https://www.linkedin.com/search/results/all/?keywords=Yash%20Shende" },
];

export type Project = {
  slug: string;
  title: string;
  role: string;
  date: string;
  short: string;
  summary: string;
  tags: string[];
  href: string;
  problem: string;
  approach: string[];
  impact: { value: string; label: string }[];
};

export const PROJECTS: Project[] = [
  {
    slug: "forexguard",
    title: "ForexGuard",
    role: "Real-Time Trader Anomaly Engine",
    date: "Mar 2026",
    short: "Real-time anomaly engine scoring 50K+ forex events with an explainable ML ensemble.",
    summary:
      "Real-time anomaly pipeline processing 50K+ forex events via RabbitMQ across 34 behavioral features, using an Isolation Forest + LSTM Autoencoder ensemble, SHAP explainability (FastAPI), PostgreSQL alerts, and a Gemini-powered Gradio demo.",
    tags: ["RabbitMQ", "PyTorch", "FastAPI", "PostgreSQL", "SHAP"],
    href: "https://github.com/melon771",
    problem:
      "Suspicious trader behaviour hides inside high-volume event streams, and flagging it needs to be both fast and explainable to a compliance reviewer.",
    approach: [
      "Streamed 50K+ forex events through RabbitMQ into a feature pipeline producing 34 behavioral features per trader.",
      "Combined an Isolation Forest with an LSTM Autoencoder into a single ensemble anomaly score.",
      "Served SHAP explanations through FastAPI so every alert shows why it fired.",
      "Persisted alerts in PostgreSQL and built a Gemini-powered Gradio demo for interactive review.",
    ],
    impact: [
      { value: "50K+", label: "events processed" },
      { value: "34", label: "behavioral features" },
      { value: "2", label: "model ensemble" },
    ],
  },
  {
    slug: "agentic-autoflows",
    title: "Agentic AI Autoflows",
    role: "YouTube RAG Assistant",
    date: "Dec 2025 – Jan 2026",
    short: "Multi-agent RAG assistant that summarises YouTube videos and auto-generates quizzes.",
    summary:
      "LangGraph & Google ADK multi-agent RAG pipeline generating 95%-accurate video summaries and interactive auto-quizzes alongside an embedded player.",
    tags: ["LangGraph", "Google ADK", "RAG", "Python"],
    href: "https://github.com/melon771",
    problem: "Long videos are hard to study from — learners need accurate summaries and a way to test themselves without leaving the player.",
    approach: [
      "Orchestrated specialised agents with LangGraph and Google ADK for retrieval, summarisation and quiz generation.",
      "Built a retrieval-augmented pipeline over video transcripts to ground every answer.",
      "Rendered summaries and interactive auto-quizzes next to an embedded player.",
    ],
    impact: [
      { value: "95%", label: "summary accuracy" },
      { value: "Multi", label: "agent workflow" },
      { value: "Auto", label: "quiz generation" },
    ],
  },
  {
    slug: "pixels-from-noise",
    title: "Pixels From Noise",
    role: "Face Generation GAN",
    date: "Seasons of Code, IITB • May – Jul 2025",
    short: "DCGAN & StyleGAN trained on 200K+ faces, reaching an FID of 20.",
    summary:
      "DCGAN & StyleGAN pipeline trained on 200K+ CelebA images with progressive growing and gradient penalty, achieving an FID score of 20.",
    tags: ["PyTorch", "StyleGAN", "DCGAN", "CelebA"],
    href: "https://github.com/melon771",
    problem: "Generating realistic faces from random noise while keeping GAN training stable.",
    approach: [
      "Implemented a DCGAN baseline, then a StyleGAN pipeline in PyTorch.",
      "Trained on 200K+ CelebA images with progressive growing.",
      "Added gradient penalty to stabilise adversarial training.",
    ],
    impact: [
      { value: "200K+", label: "training images" },
      { value: "20", label: "FID score" },
      { value: "2", label: "GAN architectures" },
    ],
  },
  {
    slug: "inmobi",
    title: "InMobi",
    role: "Incoming SDE Intern",
    date: "Bangalore • Summer 2028",
    short: "Incoming SDE intern on high-scale, low-latency backend systems.",
    summary: "Incoming Software Development Engineer Intern building high-scale, low-latency backend and platform systems.",
    tags: ["Backend", "Distributed Systems", "Low Latency"],
    href: "https://www.inmobi.com",
    problem: "Ad-tech platforms must serve enormous request volumes with tight latency budgets.",
    approach: [
      "Joining as a Software Development Engineer Intern in Bangalore for Summer 2028.",
      "Focus area: high-scale, low-latency backend and platform systems.",
    ],
    impact: [
      { value: "SDE", label: "intern role" },
      { value: "2028", label: "summer" },
      { value: "BLR", label: "location" },
    ],
  },
  {
    slug: "info-me",
    title: "Info Me",
    role: "AI Research Intern",
    date: "Jan – Feb 2026",
    short: "Optimised recommendation pipelines and built a multilingual AI persona voice pipeline.",
    summary:
      "Optimized production recommendation pipelines (MongoDB, FastAPI) and engineered a multilingual synthetic persona voice pipeline (5+ AI personas) using Google Journey & Neural2 TTS.",
    tags: ["MongoDB", "FastAPI", "TTS", "Recommenders"],
    href: "https://github.com/melon771",
    problem: "Production recommendations needed to be faster, and the product needed natural-sounding multilingual AI voices.",
    approach: [
      "Optimised production recommendation pipelines built on MongoDB and FastAPI.",
      "Engineered a multilingual synthetic persona voice pipeline with Google Journey & Neural2 TTS.",
      "Designed and voiced 5+ distinct AI personas.",
    ],
    impact: [
      { value: "5+", label: "AI personas" },
      { value: "Multi", label: "lingual voices" },
      { value: "Prod", label: "pipelines optimised" },
    ],
  },
  {
    slug: "iitb-placement-cell",
    title: "IIT Bombay Placement Cell",
    role: "Institute Internship Coordinator",
    date: "Jun 2026 – Present",
    short: "One of 24 coordinators driving an 18% YoY rise in internships for 2,900+ students.",
    summary:
      "Selected in a team of 24 from 250+ applicants; partnering with 250+ companies and 50+ universities to drive an 18% YoY internship increase for 2,900+ students and co-leading Freshmen Orientation for 1,600+ students.",
    tags: ["Leadership", "Outreach", "Operations"],
    href: "https://www.iitb.ac.in",
    problem: "Thousands of students need internship opportunities across industry and academia every year.",
    approach: [
      "Selected in a team of 24 from 250+ applicants.",
      "Partnering with 250+ companies and 50+ universities on internship outreach.",
      "Co-leading Freshmen Orientation for 1,600+ students.",
    ],
    impact: [
      { value: "18%", label: "YoY internship growth" },
      { value: "2,900+", label: "students served" },
      { value: "250+", label: "company partners" },
    ],
  },
];

export const STACK = [
  { group: "Languages", items: ["Python", "C++", "SQL", "Bash"] },
  { group: "ML / DL", items: ["PyTorch", "TensorFlow", "Scikit-learn", "XGBoost"] },
  { group: "Agents & APIs", items: ["LangGraph", "FastAPI", "RabbitMQ"] },
  { group: "Data & Infra", items: ["PostgreSQL", "MongoDB", "Docker"] },
];
