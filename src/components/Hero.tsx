"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { ArrowDown, MessageCircle, FolderOpen } from "lucide-react";
import Image from "next/image";

export function Hero() {
  const t = useTranslations("hero");

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(99,102,241,0.08),transparent)]" />
      <div className="animate-float absolute left-[15%] top-[20%] h-[500px] w-[500px] rounded-full bg-primary-500/8 blur-[140px]" />
      <div className="animate-float absolute bottom-[10%] right-[15%] h-[400px] w-[400px] rounded-full bg-accent-500/8 blur-[140px]" style={{ animationDelay: "3s" }} />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col-reverse items-center gap-14 px-6 py-32 lg:flex-row lg:gap-20">

        {/* Text content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1 text-center lg:text-left"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary-400"
          >
            {t("greeting")}
          </motion.p>

          <h1 className="mb-4 text-5xl font-extrabold leading-[1.05] tracking-tight text-white md:text-6xl lg:text-7xl">
            {t("name")}
          </h1>

          <p className="text-gradient mb-6 text-xl font-semibold md:text-2xl">
            {t("role")}
          </p>

          <p className="mb-10 max-w-lg text-lg leading-relaxed text-gray-400">
            {t("description")}
          </p>

          <div className="flex flex-col items-center gap-4 sm:flex-row lg:items-start">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 px-8 py-3.5 font-semibold text-white shadow-lg shadow-primary-500/25 transition-all hover:brightness-110 hover:shadow-xl hover:shadow-primary-500/30"
            >
              <MessageCircle size={18} />
              {t("cta_contact")}
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-8 py-3.5 font-semibold text-gray-300 transition-all hover:border-white/20 hover:bg-white/10 hover:text-white"
            >
              <FolderOpen size={18} />
              {t("cta_projects")}
            </a>
          </div>
        </motion.div>

        {/* Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="animate-float relative flex-shrink-0"
        >
          <div className="absolute -inset-2 rounded-full bg-gradient-to-br from-primary-500 via-accent-400 to-primary-600 opacity-60 blur-md" />
          <div className="relative h-64 w-64 overflow-hidden rounded-full border border-white/10 md:h-80 md:w-80">
            <Image src="/profile.jpg" alt="Artur Cadorin" fill className="object-cover" priority />
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-600 transition-colors hover:text-primary-400"
      >
        <ArrowDown size={20} className="animate-bounce" />
      </motion.a>
    </section>
  );
}
