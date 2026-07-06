"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { GithubIcon } from "./icons/GithubIcon";
import { LinkedinIcon } from "./icons/LinkedinIcon";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

const socials = [
  {
    icon: LinkedinIcon,
    label: "LinkedIn",
    href: "https://linkedin.com/in/",
  },
  {
    icon: GithubIcon,
    label: "GitHub",
    href: "https://github.com/",
  },
];

export function Contact() {
  const t = useTranslations("contact");

  return (
    <section id="contact" className="relative py-32">
      <div className="absolute right-1/4 top-0 h-96 w-96 rounded-full bg-primary-500/5 blur-[128px]" />

      <div className="relative mx-auto max-w-2xl px-6 text-center">
        <motion.div {...fadeInUp} transition={{ duration: 0.5 }}>
          <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
            {t("title")}
          </h2>
          <div className="mx-auto mb-8 h-1 w-20 rounded-full bg-gradient-to-r from-primary-500 to-accent-500" />
          <p className="mb-12 text-lg leading-relaxed text-gray-400">
            {t("description")}
          </p>
        </motion.div>

        <motion.div
          {...fadeInUp}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <a
            href="mailto:artur.cadorin95@gmail.com"
            className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 px-10 py-4 text-lg font-semibold text-white shadow-lg shadow-primary-500/25 transition-all hover:shadow-xl hover:shadow-primary-500/30 hover:brightness-110"
          >
            <Mail size={22} />
            {t("cta")}
          </a>
        </motion.div>

        <motion.div
          {...fadeInUp}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-12"
        >
          <p className="mb-6 text-sm text-gray-500">{t("or")}</p>
          <div className="flex items-center justify-center gap-4">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-gray-400 transition-all hover:border-primary-500/30 hover:text-white"
              >
                <social.icon size={18} />
                {social.label}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
