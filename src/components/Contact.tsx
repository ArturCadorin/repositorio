"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { GithubIcon } from "./icons/GithubIcon";
import { LinkedinIcon } from "./icons/LinkedinIcon";

const socials = [
  { icon: LinkedinIcon, label: "LinkedIn", href: "https://linkedin.com/in/" },
  { icon: GithubIcon, label: "GitHub", href: "https://github.com/ArturCadorin" },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

export function Contact() {
  const t = useTranslations("contact");

  return (
    <section id="contact" className="relative py-32">
      <div className="absolute left-1/2 top-0 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-primary-500/5 blur-[120px]" />

      <div className="relative mx-auto max-w-2xl px-6 text-center">

        <motion.div {...fadeUp} transition={{ duration: 0.5 }} className="mb-10">
          <h2 className="mb-4 text-4xl font-bold text-white">{t("title")}</h2>
          <div className="mx-auto mb-8 h-1 w-16 rounded-full bg-gradient-to-r from-primary-500 to-accent-500" />
          <p className="text-lg leading-relaxed text-gray-400">{t("description")}</p>
        </motion.div>

        <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.15 }}>
          <a href="mailto:artur.cadorin95@gmail.com"
            className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 px-10 py-4 text-lg font-semibold text-white shadow-lg shadow-primary-500/25 transition-all hover:brightness-110 hover:shadow-xl">
            <Mail size={20} />{t("cta")}
          </a>
        </motion.div>

        <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.25 }} className="mt-12">
          <p className="mb-6 text-sm text-gray-500">{t("or")}</p>
          <div className="flex items-center justify-center gap-4">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-gray-400 transition-all hover:border-primary-500/30 hover:text-white">
                <s.icon size={17} />{s.label}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
