export const EMAIL = "yashshende296@gmail.com";
export const RESUME = "/Resume_Yash_Shende.pdf";

export const LINKS = [
  { label: "GITHUB", href: "https://github.com/melon771" },
  { label: "LEETCODE", href: "https://leetcode.com/u/melon_771/" },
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
  internship?: boolean;
  problem: string;
  approach: string[];
  impact: { value: string; label: string }[];
};

export const PROJECTS: Project[] = [
  {
    slug: "forexguard",
    featured: true,
    title: "ForexGuard",
    role: "Real-Time Fraud Detection",
    date: "Mar 2026",
    short: "Flags unusual trader behaviour across 50K+ live forex events using an Isolation Forest and an LSTM autoencoder, and explains why each alert fired.",
    summary:
      "A streaming pipeline that monitors trader activity, scores every account with an Isolation Forest + LSTM autoencoder ensemble, and raises compliance alerts with the reasons attached. The LSTM reads each trader's recent events as a sequence, so it catches unusual patterns over time, not just single odd trades.",
    tags: ["RabbitMQ", "LSTM", "PyTorch", "FastAPI", "SHAP"],
    href: "https://github.com/melon771/Forex_Fraud_detection",
    problem:
      "Fraud in forex trading hides among thousands of normal trades. A useful system has to catch it quickly and show a reviewer why an account looks suspicious.",
    approach: [
      "Streamed 50K+ forex events through RabbitMQ and engineered 34 behavioural features per trader, including z-scores, IP deviation and PnL volatility.",
      "Combined an Isolation Forest and an LSTM autoencoder into an ensemble that assigns each trader a single risk score.",
      "Exposed SHAP explanations through a FastAPI service, showing which features drove each risk score.",
      "Logged an alert in PostgreSQL for any trader scoring above 0.75, and built a Gradio demo in which Gemini writes a short risk summary.",
    ],
    impact: [
      { value: "50K+", label: "events processed" },
      { value: "34", label: "behavioural features" },
      { value: "2", label: "models in the ensemble" },
    ],
  },
  {
    slug: "agentic-autoflows",
    featured: true,
    title: "Agentic AI Autoflows",
    role: "YouTube Study Assistant",
    date: "Dec 2025 – Jan 2026",
    short: "Paste a YouTube link and get a concise summary, plus a quiz to check what you learned.",
    summary:
      "A LangGraph RAG pipeline that processes a video's transcript, generates a summary grounded in it, and builds quiz questions from that summary, all beside an embedded player.",
    tags: ["LangGraph", "RAG", "Google ADK", "Python"],
    href: "https://github.com/melon771/YT_AI_ASSISTANT",
    problem: "Long lectures and tutorials are time-consuming to revise from. Learners want the key points and a quick way to test themselves without rewatching.",
    approach: [
      "Split each video transcript into chunks and indexed them for fast retrieval.",
      "Designed a LangGraph workflow that retrieves the relevant chunks and generates a grounded summary, achieving 95% accuracy.",
      "Auto-generated quiz questions from each summary and displayed them alongside an embedded video player.",
      "Studied Google's Agent Development Kit (ADK) and agent-to-agent (A2A) messaging to design a multi-agent version.",
    ],
    impact: [
      { value: "95%", label: "summary accuracy" },
      { value: "3", label: "stages: retrieve, summarise, quiz" },
      { value: "RAG", label: "answers grounded in the transcript" },
    ],
  },
  {
    slug: "rl-arena",
    featured: true,
    title: "RL-Arena",
    role: "Multiplayer Game + RL Agent",
    date: "Seasons of Code, IITB • May – Jul 2026",
    short: "Built a Paper.io-style territory game from scratch, then trained an AI agent to play it.",
    summary:
      "A multiplayer territory-capture game in Pygame, adapted into a reinforcement learning environment where a PPO agent learns to capture territory without getting cut off.",
    tags: ["Pygame", "Gymnasium", "PPO", "Python"],
    href: "https://github.com/melon771/Reinforcement-Learning",
    problem:
      "Territory games reward greed but punish risk: stay outside your zone too long and anyone who crosses your trail eliminates you. Can an agent learn that balance on its own?",
    approach: [
      "Coded the game in Pygame, with player movement, trails, collision detection and elimination.",
      "Implemented territory capture with a flood-fill algorithm that claims every cell enclosed by a player's loop.",
      "Wrapped the game in a custom Gymnasium environment, defining what the agent sees, the moves it can make and how it is rewarded.",
      "Trained a PPO agent with Stable-Baselines3 that learns to expand and defend its territory.",
    ],
    impact: [
      { value: "PPO", label: "agent algorithm" },
      { value: "Custom", label: "Gymnasium environment" },
      { value: "Flood fill", label: "territory capture" },
    ],
  },
  {
    slug: "rl-stock-trading",
    featured: true,
    title: "RL Stock Trader",
    role: "Deep RL Trading Agents",
    date: "SoS, MnP Club IITB • May – Jul 2026",
    short: "DQN and DDPG trading agents that returned 18.6% in backtests, beating buy-and-hold by 12.4%.",
    summary:
      "Deep reinforcement learning agents trained on historical prices and indicators, optimised for risk-adjusted returns rather than raw profit.",
    tags: ["DQN", "DDPG", "PyTorch", "Backtesting"],
    problem: "Simple strategies like buy-and-hold or moving-average crossovers ignore risk. The goal was an agent that delivers strong returns while limiting losses.",
    approach: [
      "Engineered input features from OHLCV price data and the RSI and MACD indicators.",
      "Trained two agents: DQN for discrete buy, hold and sell decisions, and DDPG for continuous position sizing.",
      "Tuned hyperparameters with grid search and validated each model through historical backtesting.",
      "Outperformed buy-and-hold by 12.4% and a moving-average crossover strategy by 38.7%, while reducing maximum drawdown from 18.2% to 12.6%.",
    ],
    impact: [
      { value: "18.6%", label: "backtested return" },
      { value: "1.42", label: "Sharpe ratio" },
      { value: "12.6%", label: "max drawdown (from 18.2%)" },
    ],
  },
  {
    slug: "info-me",
    internship: true,
    title: "Info Me",
    role: "Research Intern",
    date: "Jan – Feb 2026",
    short: "Improved recommendations in a live EdTech product and built multilingual AI voice personas.",
    summary:
      "Research internship at an AI-powered EdTech and productivity platform, contributing to its recommendation system and conversational voice features.",
    tags: ["MongoDB", "FastAPI", "Recommenders", "TTS"],
    problem: "The platform needed more personalised content recommendations, along with realistic, multilingual voices for its conversational AI features.",
    approach: [
      "Analysed user behaviour data in MongoDB to improve how content is personalised and prioritised.",
      "Developed scalable FastAPI backend components, improving system performance and user experience.",
      "Built a synthetic persona pipeline that created 5+ AI personas using Google Journey and Neural2 text-to-speech, enabling natural, multilingual voice conversations.",
    ],
    impact: [
      { value: "5+", label: "AI voice personas" },
      { value: "Live", label: "production recommender" },
      { value: "FastAPI", label: "backend services" },
    ],
  },
  {
    slug: "pixels-from-noise",
    title: "Pixels From Noise",
    role: "Face Generation with GANs",
    date: "Seasons of Code, IITB • May – Jul 2025",
    short: "Trained GANs on 200K+ celebrity photos to generate new, realistic faces, reaching an FID score of 20.",
    summary: "Trained DCGAN and StyleGAN models on the CelebA dataset to generate realistic faces from random noise.",
    tags: ["PyTorch", "StyleGAN", "DCGAN", "CelebA"],
    href: "https://github.com/melon771/Deep_Convolutional_GAN-using-CELEB-A-Dataset",
    problem: "GAN training is notoriously unstable: the generator and discriminator can collapse or stop improving. The challenge was producing sharp, realistic faces while keeping training stable.",
    approach: [
      "Built a DCGAN baseline, then progressed to StyleGAN.",
      "Trained on 200K+ CelebA images, using progressive growing to raise the output resolution step by step.",
      "Stabilised training with the Adam optimiser and a gradient penalty.",
      "Evaluated image quality with FID (lower is better), achieving a score of 20.",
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
    short: "Fine-tuned a Transformer to translate English to French, after studying RNNs and LSTMs in depth.",
    summary:
      "Built a strong foundation in sequence modelling, studying RNNs and LSTMs and why they struggle with long sentences, before fine-tuning a Seq2Seq Transformer on Opus100.",
    tags: ["Transformers", "Hugging Face", "RNN / LSTM", "PyTorch"],
    href: "https://github.com/melon771/NLP-ANALYTICS-CLUB",
    problem: "Good translation depends on context across the whole sentence, which older recurrent models struggle to retain.",
    approach: [
      "Studied RNN and LSTM architectures in depth to understand where they fall short on long sequences.",
      "Tokenised English and French text with Transformer-based tokenizers for sequence-to-sequence training.",
      "Fine-tuned a Seq2Seq Transformer on the Opus100 dataset with Hugging Face.",
    ],
    impact: [
      { value: "EN–FR", label: "language pair" },
      { value: "Opus100", label: "training dataset" },
      { value: "Seq2Seq", label: "Transformer model" },
    ],
  },
  {
    slug: "segmentation-benchmark",
    title: "Vision Benchmark",
    role: "U-Net vs SAM Segmentation",
    date: "Analytics Club, IITB • Jul – Nov 2025",
    short: "Compared U-Net and SAM for image segmentation on accuracy, speed and how well each adapts to unfamiliar images.",
    summary:
      "A benchmarking pipeline that compares a trained U-Net with Meta's Segment Anything Model (SAM), applied zero-shot without extra training, on PASCAL VOC 2012.",
    tags: ["PyTorch", "U-Net", "SAM", "OpenCV"],
    href: "https://github.com/melon771/open_CV-Analytics-CLUb",
    problem: "Does a model trained for a specific task beat a general-purpose model used out of the box? The answer depends on the metric.",
    approach: [
      "Studied image classification, object detection and segmentation using CNN-based architectures.",
      "Trained U-Net on PASCAL VOC 2012 and evaluated SAM zero-shot on the same images.",
      "Benchmarked both on mIoU, precision-recall and inference speed, then analysed how each transfers to images from a new domain.",
    ],
    impact: [
      { value: "2", label: "models compared" },
      { value: "mIoU", label: "plus speed and precision-recall" },
      { value: "VOC 2012", label: "PASCAL dataset" },
    ],
  },
  {
    slug: "iitb-placement-cell",
    title: "IIT Bombay Placement Cell",
    role: "Institute Internship Coordinator",
    date: "Jun 2026 – Present",
    short: "One of 24 coordinators chosen from 250+ applicants, running internships for 2,900+ IIT Bombay students.",
    summary: "Part of the team that brings internship opportunities to IIT Bombay, from company outreach to running interviews.",
    tags: ["Leadership", "Outreach", "Operations"],
    problem: "Thousands of students compete for internships every year, and the institute needs strong ties with companies and universities to create those openings.",
    approach: [
      "Selected as one of 24 coordinators from 250+ applicants.",
      "Part of a 2-tier team of 20+ coordinators that ran the Freshmen Orientation for 1,600+ IIT Bombay students.",
      "Building relationships with 250+ companies and 50+ international universities.",
      "Coordinating pre-internship talks, resume sessions, group discussions and interviews for 2,900+ students.",
      "Used past placement data to target outreach, contributing to an 18% year-on-year rise in internships.",
    ],
    impact: [
      { value: "18%", label: "YoY internship growth" },
      { value: "2,900+", label: "students supported" },
      { value: "250+", label: "companies engaged" },
    ],
  },
  {
    // TODO: fill in dates, work done, results and stack once confirmed.
    slug: "uga-research",
    internship: true,
    title: "University of Georgia",
    role: "Research Intern",
    date: "TBA",
    short: "Reinforcement learning research on how robots communicate, with computer vision in the loop.",
    summary: "Research internship at the University of Georgia on reinforcement learning for robot-to-robot communication, using computer vision so robots can act on what they see. Full write-up coming soon.",
    tags: ["Reinforcement Learning", "Multi-Robot", "Computer Vision"],
    problem: "Details coming soon.",
    approach: ["Details coming soon."],
    impact: [],
  },
];

export const STACK = [
  { group: "Languages", items: ["Python", "C++", "SQL", "Bash"] },
  { group: "ML / DL", items: ["PyTorch", "TensorFlow", "Scikit-learn", "XGBoost"] },
  { group: "Agents & APIs", items: ["LangGraph", "FastAPI", "RabbitMQ"] },
  { group: "Data & Infra", items: ["PostgreSQL", "MongoDB", "Docker"] },
];
