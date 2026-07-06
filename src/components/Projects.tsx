"use client";

import { useTranslations } from "next-intl";
import { useLocale } from "next-intl";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "./icons/GithubIcon";
import { projects } from "@/data/projects";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

export function Projects() {
  const t = useTranslations("projects");
  const locale = useLocale() as "pt" | "en";

  return (
    <section id="projects" className="relative py-32">
      <div className="absolute left-0 top-1/2 h-96 w-96 rounded-full bg-accent-500/5 blur-[128px]" />

      <div className="relative mx-auto max-w-6xl px-6">
        <motion.div {...fadeInUp} transition={{ duration: 0.5 }}>
          <h2 className="mb-4 text-center text-3xl font-bold text-white md:text-4xl">
            {t("title")}
          </h2>
          <div className="mx-auto mb-4 h-1 w-20 rounded-full bg-gradient-to-r from-primary-500 to-accent-500" />
          <p className="mx-auto mb-16 max-w-lg text-center text-gray-400">
            {t("subtitle")}
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <motion.div
              key={project.slug}
              {...fadeInUp}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              className="glass group overflow-hidden rounded-2xl transition-all hover:border-primary-500/30 hover:bg-white/[0.08]"
            >
              {/* Image placeholder */}
              <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-primary-500/20 to-accent-500/10">
                <div className="flex h-full items-center justify-center">
                  <span className="text-4xl font-bold text-white/10">
                    {project.title[locale].charAt(0)}
                  </span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-dark-card/80 to-transparent" />
              </div>

              <div className="p-6">
                <h3 className="mb-2 text-lg font-bold text-white">
                  {project.title[locale]}
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-gray-400">
                  {project.description[locale]}
                </p>

                <div className="mb-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-primary-500/10 px-2.5 py-1 text-xs font-medium text-primary-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-primary-500/10 px-4 py-2 text-xs font-medium text-primary-400 transition-all hover:bg-primary-500/20"
                    >
                      <ExternalLink size={14} />
                      {t("view")}
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-4 py-2 text-xs font-medium text-gray-400 transition-all hover:border-white/20 hover:text-white"
                    >
                      <GithubIcon size={14} />
                      {t("code")}
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
