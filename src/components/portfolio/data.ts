export const EMAIL = "yashshende296@gmail.com";
export const RESUME = "/Resume_Yash_Shende.pdf";

export const LINKS = [
  { label: "GITHUB", href: "https://github.com/melon771" },
  { label: "LEETCODE", href: "https://leetcode.com/u/melon771" },
  { label: "LINKEDIN", href: "https://www.linkedin.com/in/yash-shende-409586323/" },
];

export type Project = {
  slug: string;
  title: string;
  role: string;
  date: string;
  short: string;
  summary: string;
  tags: string[];
  href?: string;
  featured?: boolean;
  problem: string;
  approach: string[];
  impact: { value: string; label: string }[];
};

export const PROJECTS: Project[] = [
  {
    slug: "forexguard",
    featured: true,
    title: "ForexGuard",
    role: "Real-Time Trader Anomaly Engine",
    date: "Mar 2026",
    short: "Spots suspicious traders in real time across 50K+ events, and explains every alert.",
    summary:
      "Real-time anomaly pipeline processing 50K+ forex events via RabbitMQ across 34 behavioral features, using an Isolation Forest + LSTM Autoencoder ensemble, SHAP explainability (FastAPI), PostgreSQL alerts, and a Gemini-powered Gradio demo.",
    tags: ["RabbitMQ", "PyTorch", "FastAPI", "PostgreSQL", "SHAP"],
    href: "https://github.com/melon771/Forex_Fraud_detection",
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
    featured: true,
    title: "Agentic AI Autoflows",
    role: "YouTube RAG Assistant",
    date: "Dec 2025 – Jan 2026",
    short: "Turns any YouTube video into an accurate summary and a quiz to test yourself.",
    summary:
      "LangGraph & Google ADK multi-agent RAG pipeline generating 95%-accurate video summaries and interactive auto-quizzes alongside an embedded player.",
    tags: ["LangGraph", "Google ADK", "RAG", "Python"],
    href: "https://github.com/melon771/YT_AI_ASSISTANT",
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
    slug: "rl-arena",
    featured: true,
    title: "RL-Arena",
    role: "Multiplayer Game + RL Agent",
    date: "Seasons of Code, IITB • May – Jul 2026",
    short: "A territory-capture multiplayer game, and a PPO agent that learned to play it.",
    summary:
      "A Paper.io-style multiplayer game built in Pygame, wrapped as a custom Gymnasium environment and used to train a PPO agent for territory control.",
    tags: ["Pygame", "Gymnasium", "PPO", "Python"],
    href: "https://github.com/melon771/Reinforcement-Learning",
    problem: "Teaching an agent to balance risk and reward: grab more territory without getting cut off.",
    approach: [
      "Built the game from scratch: movement, trails, collisions and eliminations.",
      "Used flood fill to capture enclosed regions as owned territory.",
      "Wrapped it as a Gymnasium environment and trained a PPO agent with Stable-Baselines3.",
    ],
    impact: [
      { value: "PPO", label: "trained agent" },
      { value: "Custom", label: "Gym environment" },
      { value: "Multi", label: "player game" },
    ],
  },
  {
    slug: "rl-stock-trading",
    featured: true,
    title: "RL Stock Trader",
    role: "Deep RL Trading Agent",
    date: "SoS, IITB • May – Jul 2026",
    short: "DQN & DDPG agents that beat buy-and-hold with an 18.6% return.",
    summary:
      "Deep reinforcement learning trading agents (DQN & DDPG) that reached an 18.6% return with a 1.42 Sharpe ratio, outperforming classic baselines.",
    tags: ["DQN", "DDPG", "PyTorch", "Backtesting"],
    problem: "Rule-based strategies chase returns but ignore risk. Could an agent learn to trade for both?",
    approach: [
      "Trained DQN and DDPG agents on price, RSI and MACD signals.",
      "Tuned with grid search and validated through backtesting.",
      "Compared against buy-and-hold and moving-average crossover.",
    ],
    impact: [
      { value: "18.6%", label: "return" },
      { value: "1.42", label: "Sharpe ratio" },
      { value: "12.6%", label: "max drawdown" },
    ],
  },
  {
    slug: "info-me",
    title: "Info Me",
    role: "AI Research Intern",
    date: "Jan – Feb 2026",
    short: "Sharpened production recommendations and gave the product 5+ lifelike AI voices.",
    summary:
      "Optimized production recommendation pipelines (MongoDB, FastAPI) and engineered a multilingual synthetic persona voice pipeline (5+ AI personas) using Google Journey & Neural2 TTS.",
    tags: ["MongoDB", "FastAPI", "TTS", "Recommenders"],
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
    slug: "pixels-from-noise",
    title: "Pixels From Noise",
    role: "Face Generation GAN",
    date: "Seasons of Code, IITB • May – Jul 2025",
    short: "DCGAN & StyleGAN trained on 200K+ faces, reaching an FID of 20.",
    summary:
      "DCGAN & StyleGAN pipeline trained on 200K+ CelebA images with progressive growing and gradient penalty, achieving an FID score of 20.",
    tags: ["PyTorch", "StyleGAN", "DCGAN", "CelebA"],
    href: "https://github.com/melon771/Deep_Convolutional_GAN-using-CELEB-A-Dataset",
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
    slug: "neural-translation",
    title: "Neural Translation",
    role: "English to French Transformer",
    date: "Analytics Club, IITB • Jul – Nov 2025",
    short: "A Transformer that translates English to French, built on a deep dive from RNNs to attention.",
    summary:
      "Studied sequence models from RNNs and LSTMs through to Transformers, then fine-tuned a Seq2Seq Transformer on Opus100 for English to French translation.",
    tags: ["Transformers", "Hugging Face", "RNN / LSTM", "PyTorch"],
    href: "https://github.com/melon771/NLP-ANALYTICS-CLUB",
    problem: "Translation needs a model that understands context across a whole sentence, not word by word.",
    approach: [
      "Studied RNN and LSTM architectures in depth to understand where they fall short on long sequences.",
      "Prepared text with Transformer-based tokenization for sequence-to-sequence training.",
      "Fine-tuned a Seq2Seq Transformer on the Opus100 dataset with Hugging Face.",
    ],
    impact: [
      { value: "EN–FR", label: "translation" },
      { value: "Opus100", label: "training dataset" },
      { value: "RNN to", label: "Transformer deep dive" },
    ],
  },
  {
    slug: "segmentation-benchmark",
    title: "Vision Benchmark",
    role: "U-Net vs SAM Segmentation",
    date: "Analytics Club, IITB • Jul – Nov 2025",
    short: "A head-to-head test of U-Net and SAM on image segmentation: accuracy, speed and transfer.",
    summary:
      "A computer vision benchmarking pipeline comparing U-Net and SAM on PASCAL VOC 2012 by mIoU, precision-recall and inference speed, including zero-shot and domain-transfer tests.",
    tags: ["OpenCV", "U-Net", "SAM", "PyTorch"],
    href: "https://github.com/melon771/open_CV-Analytics-CLUb",
    problem: "Is a trained specialist model better than a general zero-shot one? It depends on what you measure.",
    approach: [
      "Covered classification, detection and segmentation with CNN-based models.",
      "Trained U-Net and ran SAM zero-shot on PASCAL VOC 2012.",
      "Compared them on mIoU, precision-recall, inference speed and domain transfer.",
    ],
    impact: [
      { value: "2", label: "models compared" },
      { value: "mIoU", label: "plus speed & PR" },
      { value: "VOC", label: "PASCAL 2012" },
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
