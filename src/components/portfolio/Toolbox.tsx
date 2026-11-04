import { motion } from "framer-motion";

const TOOLS = ["Python", "C++", "PyTorch", "FastAPI", "LangGraph", "RabbitMQ", "PostgreSQL", "MongoDB", "Docker", "TensorFlow", "XGBoost", "Scikit-learn"];

export function Toolbox() {
  return (
    <section className="bg-background px-3 py-24 md:px-8">
      <p className="hud text-center text-xs"><span className="text-primary">SOME TOOLS</span> ✦ I SHIP WITH</p>
      <p className="mx-auto mt-3 max-w-md text-center text-sm text-muted-foreground">
        The stack behind the pipelines, agents and models below.
      </p>
      <div className="mt-10 rounded-[36px] border border-border p-4">
        <div className="caution mb-4 h-3 rounded-full opacity-60" />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-6">
          {TOOLS.map((t, i) => (
            <motion.div
              key={t}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="display-title flex h-28 items-center justify-center rounded-2xl border border-border bg-card text-2xl text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              {t}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
