"use client";

import { useTranslations, useLocale } from "next-intl";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "./icons/GithubIcon";
import { projects } from "@/data/projects";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

export function Projects() {
  const t = useTranslations("projects");
  const locale = useLocale() as "pt" | "en";

  return (
    <section id="projects" className="relative py-32">
      <div className="absolute left-0 top-1/2 h-[500px] w-[500px] rounded-full bg-accent-500/5 blur-[140px]" />

      <div className="relative mx-auto max-w-6xl px-6">

        <motion.div {...fadeUp} transition={{ duration: 0.5 }} className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-white">{t("title")}</h2>
          <div className="mx-auto mb-4 h-1 w-16 rounded-full bg-gradient-to-r from-primary-500 to-accent-500" />
          <p className="mx-auto max-w-md text-gray-400">{t("subtitle")}</p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <motion.article key={project.slug} {...fadeUp} transition={{ duration: 0.5, delay: 0.1 * i }}
              className="glass group overflow-hidden rounded-2xl transition-all hover:border-primary-500/25 hover:bg-white/[0.07]">

              {/* Card header gradient */}
              <div className="relative h-44 bg-gradient-to-br from-primary-600/20 via-dark-lighter to-accent-500/10">
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-7xl font-black text-white/5">{project.title[locale].charAt(0)}</span>
                </div>
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-dark-light/80 to-transparent" />
              </div>

              <div className="p-6">
                <h3 className="mb-2 text-lg font-bold text-white">{project.title[locale]}</h3>
                <p className="mb-4 text-sm leading-relaxed text-gray-400">{project.description[locale]}</p>

                <div className="mb-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-primary-500/10 px-2.5 py-1 text-xs font-medium text-primary-400">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-primary-500/15 to-accent-500/10 px-4 py-2 text-xs font-medium text-primary-400 transition-all hover:from-primary-500/25 hover:to-accent-500/20">
                      <ExternalLink size={13} />{t("view")}
                    </a>
                  )}
                  {project.repoUrl && (
                    <a href={project.repoUrl} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-4 py-2 text-xs font-medium text-gray-400 transition-all hover:border-white/20 hover:text-white">
                      <GithubIcon size={13} />{t("code")}
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
