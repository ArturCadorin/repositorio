"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Code2, Brain, Zap } from "lucide-react";

const services = [
  { icon: Code2, key: "dev" as const },
  { icon: Brain, key: "ai" as const },
  { icon: Zap, key: "auto" as const },
];

const technologies = [
  { category: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
  { category: "Backend", items: ["Spring Boot", "Node.js", "Python", "PostgreSQL"] },
  { category: "I.A. & ML", items: ["OpenAI", "LangChain", "RAG", "Prompt Engineering"] },
  { category: "DevOps", items: ["Git", "Docker", "Vercel", "AWS"] },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

export function About() {
  const t = useTranslations("about");

  return (
    <section id="about" className="relative py-32">
      <div className="absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-primary-500/5 blur-[140px]" />

      <div className="relative mx-auto max-w-6xl px-6">

        <motion.div {...fadeUp} transition={{ duration: 0.5 }} className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-white">{t("title")}</h2>
          <div className="mx-auto h-1 w-16 rounded-full bg-gradient-to-r from-primary-500 to-accent-500" />
        </motion.div>

        <motion.p {...fadeUp} transition={{ duration: 0.5, delay: 0.1 }}
          className="mx-auto mb-24 max-w-3xl text-center text-lg leading-relaxed text-gray-400">
          {t("description")}
        </motion.p>

        <motion.h3 {...fadeUp} transition={{ duration: 0.5 }}
          className="mb-10 text-center text-xl font-semibold text-white">
          {t("services_title")}
        </motion.h3>

        <div className="mb-24 grid gap-6 md:grid-cols-3">
          {services.map((s, i) => (
            <motion.div key={s.key} {...fadeUp} transition={{ duration: 0.5, delay: 0.1 * i }}
              className="glass group rounded-2xl p-8 transition-all hover:border-primary-500/30 hover:bg-white/[0.07]">
              <div className="mb-5 inline-flex rounded-xl bg-gradient-to-br from-primary-500/20 to-accent-500/10 p-3">
                <s.icon size={26} className="text-primary-400 transition-colors group-hover:text-accent-400" />
              </div>
              <h4 className="mb-2 text-lg font-semibold text-white">{t(`service_${s.key}_title`)}</h4>
              <p className="text-sm leading-relaxed text-gray-400">{t(`service_${s.key}_desc`)}</p>
            </motion.div>
          ))}
        </div>

        <motion.h3 {...fadeUp} transition={{ duration: 0.5 }}
          className="mb-10 text-center text-xl font-semibold text-white">
          {t("tech_title")}
        </motion.h3>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {technologies.map((tech, i) => (
            <motion.div key={tech.category} {...fadeUp} transition={{ duration: 0.5, delay: 0.1 * i }}>
              <h4 className="text-gradient mb-4 text-xs font-bold uppercase tracking-widest">{tech.category}</h4>
              <div className="flex flex-wrap gap-2">
                {tech.items.map((item) => (
                  <span key={item}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-gray-300 transition-all hover:border-primary-500/40 hover:text-white">
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
